export function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
}: {
  image: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[420px] items-center overflow-hidden">
      <img src={image} alt="" width={1920} height={800} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-24">
        <span className="inline-block border-l-4 border-accent pl-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">{eyebrow}</span>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-base text-white/85 md:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}