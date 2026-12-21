import prestationAnchors from '@/core/constants/prestation-anchors';
import routes from '@/core/constants/routes';
import { Link } from 'react-router-dom';

const INTRO = `L’atelier accompagne particuliers et professionnels dans leurs projets de rénovation, réhabilitation, extension et construction neuve. Notre approche associe qualité architecturale, rigueur, performance environnementale et attention portée aux usages pour concevoir des espaces durables, confortables et adaptés à chaque mode de vie et besoins.`;

const APPROCHE = `Nous plaçons l’usager au cœur de chaque projet à travers une démarche fondée sur l’écoute, le dialogue et la recherche de solutions adaptées. Spécialisés dans la rénovation énergétique de logements anciens, réhabilitation de maisons rurales et l’utilisation de matériaux biosourcés. Les enjeux écologiques comme opportunité, pas comme contrainte. Nous concevons des architectures sobres, pérennes et respectueuses de leur environnement sur le long terme.`;

const DOMAINES = [
  { label: 'Études de faisabilité et conseil', anchor: prestationAnchors.etudesConseil },
  { label: 'Conception architecturale', anchor: prestationAnchors.conceptionArchitecturale },
  { label: 'Rénovation et réhabilitation', anchor: prestationAnchors.renovationRehabilitation },
  { label: 'Extensions et surélévations', anchor: prestationAnchors.extensionsSurelevations },
  { label: 'Architecture intérieure', anchor: prestationAnchors.architectureInterieure },
  { label: 'Architecture commerciale', anchor: prestationAnchors.architectureCommerciale },
  { label: 'Démarches administratives', anchor: prestationAnchors.demarchesAdministratives },
  { label: 'Maitrise d’œuvre et suivi de chantier', anchor: prestationAnchors.maitriseOeuvre },
];

export default function PhilosophySection() {
  return (
    <section
      id="prestations"
      className="w-full bg-[var(--lga-bg)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1216px]">
        <div className="ml-auto flex max-w-[904px] flex-col text-right lg:mr-[104px]">
          <p className="font-display text-[13px] leading-[22px] font-normal text-[var(--lga-ink)]">
            {INTRO}
          </p>

          <h3 className="font-display mt-[50px] text-[13px] leading-[16.5px] font-black tracking-[0.0556em] text-[var(--lga-muted)]">
            Concevoir avec sens
          </h3>
          <p className="font-display mt-[10px] text-[13px] leading-[22px] font-normal text-[var(--lga-ink)]">
            {APPROCHE}
          </p>

          <h3 className="font-display mt-[50px] text-[13px] leading-[16.5px] font-black tracking-[0.0556em] text-[var(--lga-muted)]">
            Domaines d’intervention
          </h3>
          <ul className="mt-[10px] flex flex-col gap-[10px]">
            {DOMAINES.map(({ label, anchor }) => (
              <li key={anchor}>
                <Link
                  to={`${routes.prestations}#${anchor}`}
                  className="font-display text-[13px] leading-[16.5px] font-medium tracking-[0.0611em] text-[var(--lga-muted)] underline underline-offset-4 transition-colors hover:text-[var(--lga-ink)]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
