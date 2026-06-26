import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";

export function HeroCarousel({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % images.length), 5000);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <section className="relative isolate min-h-[720px] overflow-hidden">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          width={1920}
          height={1080}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ${i === active ? "opacity-100" : "opacity-0"}`}
          style={{ transform: i === active ? "scale(1.05)" : "scale(1)", transition: "opacity 1.5s ease, transform 6s ease" }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
      <div className="relative mx-auto flex min-h-[720px] max-w-7xl flex-col justify-center px-6 pt-32 pb-20">
        <span className="mb-4 inline-block w-fit border-l-4 border-accent pl-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
          Custom Metals Crafted Brilliance
        </span>
        <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] text-white md:text-7xl">
          Custom Metal <span className="text-accent">Fabrication</span> Solutions
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/85">
          Your reliable partner for custom metal fabrication, structural works, gates &amp; railings, and industrial fabrication — built for residential, commercial, and industrial projects.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/services" className="rounded-sm bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-accent-foreground transition hover:brightness-110">
            Explore Services
          </Link>
          <Link to="/contact" className="rounded-sm border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white backdrop-blur transition hover:bg-white/10">
            Request a Quote
          </Link>
          <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="rounded-sm bg-[#25D366] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110">
            WhatsApp
          </a>
        </div>
        <div className="mt-12 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-10 bg-accent" : "w-5 bg-white/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}