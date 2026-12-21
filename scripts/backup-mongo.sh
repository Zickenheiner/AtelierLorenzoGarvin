#!/usr/bin/env bash
#
# Daily MongoDB backup for AtelierLorenzoGarvin.
#
# Runs mongodump *inside* the running mongo container (so the root password is
# read from the container's own environment and is never exposed in the host
# process list), streams a gzipped archive to the host, and prunes old backups.
#
# Restore with:
#   gunzip -c backups/mongo_YYYY-MM-DD_HHMMSS.archive.gz \
#     | docker exec -i atelierlorenzogarvin-mongo-1 sh -c \
#       'mongorestore --username "$MONGO_INITDB_ROOT_USERNAME" \
#          --password "$MONGO_INITDB_ROOT_PASSWORD" \
#          --authenticationDatabase admin --archive --gzip --drop'
#
set -euo pipefail

CONTAINER="atelierlorenzogarvin-mongo-1"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKUP_DIR="${SCRIPT_DIR}/../backups"
RETENTION_DAYS="${RETENTION_DAYS:-14}"

mkdir -p "$BACKUP_DIR"
STAMP="$(date +%Y-%m-%d_%H%M%S)"
OUT="${BACKUP_DIR}/mongo_${STAMP}.archive.gz"

# Fail if the container isn't running rather than writing an empty archive.
if [ -z "$(docker ps -q -f name="^${CONTAINER}$")" ]; then
  echo "ERROR: container ${CONTAINER} is not running — aborting backup." >&2
  exit 1
fi

# Dump to a temp file first; only promote to the final name on success so a
# failed/partial dump never looks like a valid backup.
TMP="${OUT}.partial"
docker exec "$CONTAINER" sh -c \
  'mongodump --username "$MONGO_INITDB_ROOT_USERNAME" --password "$MONGO_INITDB_ROOT_PASSWORD" --authenticationDatabase admin --archive --gzip' \
  > "$TMP"

# A valid gzipped mongodump archive is never empty.
if [ ! -s "$TMP" ]; then
  echo "ERROR: dump produced an empty file — aborting." >&2
  rm -f "$TMP"
  exit 1
fi
mv "$TMP" "$OUT"

# Rotate: drop archives older than the retention window.
find "$BACKUP_DIR" -maxdepth 1 -name 'mongo_*.archive.gz' -mtime +"$RETENTION_DAYS" -delete

echo "Backup OK: ${OUT} ($(du -h "$OUT" | cut -f1))"
