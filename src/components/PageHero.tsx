interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  backgroundImage?: string;
  backgroundAlt?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  backgroundImage = '/images/hero-abu-dhabi.jpg',
  backgroundAlt = 'Abu Dhabi modern skyline',
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
      {backgroundImage && (
        <>
          <img
            src={backgroundImage}
            alt={backgroundAlt}
            className="absolute inset-0 z-0 h-full w-full object-cover object-center opacity-90"
          />
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-navy-950/85 via-navy-950/45 to-navy-950/15" />
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-navy-950/65 via-transparent to-navy-950/25" />
        </>
      )}
      <div className="hero-grain pointer-events-none absolute inset-0 z-10 opacity-40" />
      <div className="pointer-events-none absolute -right-24 -top-24 z-10 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl" />

      <div className="container-x relative z-20 max-w-4xl">
        <span className="eyebrow-light">{eyebrow}</span>
        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white drop-shadow-[0_2px_12px_rgba(9,26,42,0.85)] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow-[0_1px_8px_rgba(9,26,42,0.8)] sm:text-lg">
          {subtitle}
        </p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
    </section>
  );
}
