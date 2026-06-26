import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { QuoteSection } from "@/components/site/QuoteForm";
import heroLaser from "@/assets/hero-laser.jpg";
import heroEngineering from "@/assets/hero-engineering.jpg";
import heroRobots from "@/assets/hero-robots.jpg";
import featureCnc from "@/assets/feature-cnc.jpg";
import featureParts from "@/assets/feature-parts.jpg";
import featureExport from "@/assets/feature-export.jpg";
import serviceWelding from "@/assets/service-welding.jpg";
import archFacade from "@/assets/arch-facade.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Custom Metal Fabrication | MI IRON WORLD" },
      { name: "description", content: "Custom metal fabrication, structural works, gates & railings, industrial fabrication, decorative metal solutions and custom metal design & manufacturing." },
      { property: "og:title", content: "Our Services — MI IRON WORLD" },
      { property: "og:description", content: "End-to-end precision fabrication services under one roof." },
      { property: "og:image", content: heroLaser },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    title: "Custom Metal Fabrication",
    img: heroEngineering,
    blurb: "Bespoke metal fabrication tailored to your exact specifications.",
    details: "We specialize in custom metal fabrication, creating unique metal products designed and manufactured to your exact requirements. From concept to completion, our team works closely with you to ensure every piece meets your vision and specifications.",
    bullets: ["Bespoke design & fabrication", "Tailored to customer requirements", "From concept to completion", "Residential, commercial & industrial"],
  },
  {
    title: "Structural Metal Works",
    img: heroLaser,
    blurb: "Strong, durable metal structures for buildings and infrastructure.",
    details: "We fabricate and install structural metal components for buildings, warehouses, and infrastructure projects. Our structural works are engineered for strength, durability, and compliance with safety standards.",
    bullets: ["Building structures & frames", "Canopies & shelters", "Mezzanine floors", "Industrial structures"],
  },
  {
    title: "Gates & Railings",
    img: featureParts,
    blurb: "Designer gates, railings and balustrades for every space.",
    details: "From elegant residential gates to robust commercial railings and staircase balustrades, we design and fabricate entrance solutions that combine security with aesthetics.",
    bullets: ["Designer compound gates", "Balcony railings", "Staircase balustrades", "Security grills & fencing"],
  },
  {
    title: "Industrial Fabrication",
    img: featureCnc,
    blurb: "Heavy-duty fabrication for factories, warehouses and industry.",
    details: "We provide industrial-grade metal fabrication solutions for factories, warehouses, processing plants and industrial facilities. Our industrial work is built to withstand demanding environments.",
    bullets: ["Factory equipment & frames", "Conveyor systems", "Machine bases & guards", "Storage & racking systems"],
  },
  {
    title: "Decorative Metal Solutions",
    img: featureExport,
    blurb: "Laser-cut screens, wall art and decorative installations.",
    details: "Transform spaces with decorative metal elements — laser-cut screens, jali panels, wall art, partitions, and custom decorative installations for homes, offices, and commercial spaces.",
    bullets: ["Laser-cut screens & jali", "Metal wall art & murals", "Room partitions & dividers", "Custom decorative installations"],
  },
  {
    title: "Custom Metal Design & Manufacturing",
    img: archFacade,
    blurb: "From your idea to finished metal product — we make it happen.",
    details: "Have a unique idea? We provide end-to-end custom metal design and manufacturing services. Share your concept or drawing, and we'll handle the rest — from design refinement to fabrication and finishing.",
    bullets: ["Concept to finished product", "Custom furniture & fixtures", "Signage & branding elements", "One-off prototypes & small batches"],
  },
];

function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <PageHero
        image={heroRobots}
        eyebrow="What We Do"
        title="Complete metal solutions, under one roof."
        subtitle="From design to finished installation — six integrated services delivering quality craftsmanship for every project."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <a key={s.title} href={`#${s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="group block overflow-hidden rounded-md bg-card shadow-sm ring-1 ring-border transition hover:shadow-lg">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={s.img} alt={s.title} width={600} height={450} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold uppercase tracking-wide">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-20 bg-secondary py-20">
        {services.map((s, i) => (
          <div key={s.title} id={s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="mx-auto max-w-7xl px-6">
            <div className={`grid gap-10 md:grid-cols-2 md:items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <img src={s.img} alt={s.title} width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover shadow-xl ring-1 ring-border" />
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Service {String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">{s.title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{s.details}</p>
                <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>

      <QuoteSection />
      <Footer />
    </div>
  );
}