import { createFileRoute, Link } from "@tanstack/react-router";
import heroLaser from "@/assets/hero-laser.jpg";
import featureParts from "@/assets/feature-parts.jpg";
import featureCnc from "@/assets/feature-cnc.jpg";
import featureExport from "@/assets/feature-export.jpg";
import archFacade from "@/assets/arch-facade.jpg";
import serviceWelding from "@/assets/service-welding.jpg";
import heroRobots from "@/assets/hero-robots.jpg";
import heroWarehouse from "@/assets/hero-warehouse.jpg";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { HeroCarousel } from "@/components/site/HeroCarousel";
import { QuoteSection } from "@/components/site/QuoteForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MI IRON WORLD — Custom Metal Fabrication" },
      { name: "description", content: "Custom metal fabrication, structural works, gates & railings, and decorative metal solutions for residential, commercial, and industrial projects." },
      { property: "og:title", content: "MI IRON WORLD — Custom Metal Fabrication" },
      { property: "og:description", content: "Custom metals crafted brilliance. Innovative metal fabrication solutions for every project." },
      { property: "og:image", content: heroLaser },
    ],
  }),
  component: Index,
});

const services = [
  { title: "CAD Designing", img: featureCnc, to: "/services" as const },
  { title: "CNC Laser Cutting", img: heroLaser, to: "/services" as const },
  { title: "Sheet Metal Bending", img: featureParts, to: "/services" as const },
  { title: "Press Shop", img: featureParts, to: "/services" as const },
  { title: "CNC Machining", img: featureCnc, to: "/services" as const },
  { title: "Welding & Automation", img: serviceWelding, to: "/services" as const },
  { title: "Assembly", img: featureParts, to: "/services" as const },
  { title: "Surface Treatment", img: archFacade, to: "/services" as const },
];

const capabilities = [
  "Custom Metal Fabrication tailored to your specifications",
  "Structural Metal Works for residential and commercial buildings",
  "Gates & Railings — designer compound gates, balcony railings, staircase balustrades",
  "Industrial Fabrication for factories, warehouses, and infrastructure",
  "Decorative Metal Solutions — laser-cut screens, wall art, partitions",
  "Custom Metal Design & Manufacturing from concept to finished product",
  "High-quality craftsmanship with attention to every detail",
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header transparent />
      <HeroCarousel images={[heroLaser, heroRobots, heroWarehouse, serviceWelding, archFacade]} />

      {/* Intro */}
      <section className="border-b border-border bg-background py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Custom Metals Crafted Brilliance</h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-accent" />
          <p className="mt-8 text-base leading-relaxed text-muted-foreground md:text-lg">
            MI IRON WORLD is a fabrication industry specializing in custom metal solutions. We design and manufacture bold, functional, and stylish metal products tailored to customer requirements. We are creators of innovative metal fabrication solutions, delivering high-quality craftsmanship for residential, commercial, and industrial projects.
          </p>
        </div>
        <div className="mx-auto mt-14 grid max-w-7xl gap-6 px-6 md:grid-cols-3">
          {[
            { img: featureParts, title: "Custom Solutions", text: "Every project is uniquely designed and fabricated to your exact specifications and requirements." },
            { img: featureCnc, title: "Quality Craftsmanship", text: "We take pride in delivering high-quality metalwork with attention to every detail." },
            { img: featureExport, title: "End-to-End Service", text: "From design consultation to fabrication and installation — we handle it all." },
          ].map((f) => (
            <article key={f.title} className="group overflow-hidden rounded-md bg-card shadow-sm ring-1 ring-border transition hover:shadow-lg">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={f.img} alt="" width={1024} height={768} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold uppercase tracking-wide md:text-4xl">Our Services</h2>
            <div className="mx-auto mt-4 h-1 w-16 bg-accent" />
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
              A vast gamut of services with extensive in-house technologies to meet every sheet metal fabrication need.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
            {services.map((s) => (
              <Link key={s.title} to={s.to} className="group relative block overflow-hidden rounded-md bg-card shadow ring-1 ring-border">
                <div className="aspect-square overflow-hidden">
                  <img src={s.img} alt={s.title} width={600} height={600} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-primary-foreground">{s.title}</h3>
                  <div className="mt-2 h-0.5 w-8 bg-accent transition-all duration-300 group-hover:w-16" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold uppercase tracking-wide md:text-4xl">Why MI IRON WORLD</h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-accent" />
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <div key={c} className="flex gap-4 rounded-md bg-card p-6 shadow-sm ring-1 ring-border transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-accent text-sm font-black text-accent-foreground">
                {String(i + 1).padStart(2, "0")}
              </div>
              <p className="text-sm font-medium leading-relaxed text-foreground">{c}</p>
            </div>
          ))}
          <p className="text-center text-sm text-muted-foreground md:col-span-2 lg:col-span-4">Contact us to discuss your custom metal fabrication needs.</p>
          </div>
        </div>
      </section>

      <QuoteSection />
      <Footer />
    </div>
  );
}
