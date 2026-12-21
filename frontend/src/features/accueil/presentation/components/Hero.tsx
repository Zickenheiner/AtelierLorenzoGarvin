export default function Hero() {
  return (
    <section
      aria-label="Atelier d'architecture LGA — accueil"
      className="relative h-screen w-full overflow-hidden"
    >
      <img
        src="/images/hero-blackpatio.webp"
        alt="Patio architectural — atelier LGA"
        width={1920}
        height={1281}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 h-screen w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-[var(--lga-hero-tint)]/30 mix-blend-multiply" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1280px] flex-col items-end justify-end px-8 py-24">
        <div className="flex flex-col items-center pb-4 text-center text-[var(--lga-hero-text)]">
          <h1 className="font-display block text-[24px] leading-[1.15] md:text-[32px] font-normal tracking-[-0.064em] text-end">
            architecture durable
            <br />
            et rénovation écologique
          </h1>
        </div>
      </div>
    </section>
  );
}
