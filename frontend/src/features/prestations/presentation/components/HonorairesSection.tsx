export default function HonorairesSection() {
  return (
    <section className="w-full bg-lga-surface px-8 py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="flex max-w-[464px] flex-col gap-5">
          <span
            className="text-[16px] leading-[17px] tracking-[0.14em] text-lga-muted uppercase"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
          >
            02 / Honoraires adaptés
          </span>
          <div
            className="flex flex-col gap-5 text-[13px] leading-[20px] text-[#5f5e5e]"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}
          >
            <p>
              Parce que chaque projet possède ses propres enjeux, les honoraires sont définis sur
              mesure en fonction de la nature du projet, de sa complexité et de l’étendue de la
              mission confiée.
            </p>
            <p>
              L’atelier peut intervenir à différentes étapes du processus, depuis le conseil
              ponctuel ou l’étude préalable jusqu’à la mission complète de conception et de suivi
              des travaux.
            </p>
            <p style={{ fontWeight: 600 }}>
              À l’issue d’un premier échange, nous définissons ensemble l’accompagnement le plus
              adapté à vos besoins et établissons une proposition d’honoraires transparente et
              détaillée.
            </p>
          </div>
        </div>

        <img
          src="/images/prestation-service-03-interieur.webp"
          alt="Escalier en béton et main courante — honoraires adaptés"
          width={1333}
          height={2000}
          loading="lazy"
          className="h-[550px] w-full object-cover grayscale"
        />
      </div>
    </section>
  );
}
