import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { QuoteSection } from "@/components/site/QuoteForm";
import archFacade from "@/assets/arch-facade.jpg";
import featureParts from "@/assets/feature-parts.jpg";
import featureCnc from "@/assets/feature-cnc.jpg";
import featureExport from "@/assets/feature-export.jpg";
import heroLaser from "@/assets/hero-laser.jpg";
import serviceWelding from "@/assets/service-welding.jpg";

export const Route = createFileRoute("/architectural")({
  head: () => ({
    meta: [
      { title: "Architectural Metalwork — Facades, Screens, Railings | MI IRON WORLD" },
      { name: "description", content: "Architectural metalwork: laser-cut facades, jali screens, railings, gates and decorative metal installations for architects and designers." },
      { property: "og:title", content: "Architectural Metalwork — MI IRON WORLD" },
      { property: "og:description", content: "Laser-cut facades, screens, railings and bespoke metal art for architects and designers." },
      { property: "og:image", content: archFacade },
    ],
  }),
  component: ArchitecturalPage,
});

const products = [
  { name: "Laser-Cut Facades", img: archFacade, text: "Perforated and patterned facade panels in MS, SS and aluminium, designed to enhance building exteriors with striking visual appeal." },
  { name: "Jali & Divider Screens", img: featureParts, text: "Intricate jali patterns and bespoke partition screens with custom artwork from your drawings, finished in powder coat or paint." },
  { name: "Metal Ceilings & Pergolas", img: featureCnc, text: "Modular metal ceilings, baffles and outdoor pergolas in aluminium and galvanised steel for hospitality and commercial spaces." },
  { name: "Gates, Grills & Railings", img: featureExport, text: "Designer compound gates, balcony railings and staircase balustrades fabricated in MS, SS and other metals with hand-finished welds." },
  { name: "Metal Wall Art", img: heroLaser, text: "Custom laser-cut wall art, signage and decorative metal installations sized from small accent pieces to large-scale murals." },
  { name: "Furniture & Accessories", img: serviceWelding, text: "Custom metal furniture frames, planters, light fixtures and decorative accessory pieces for residential and commercial spaces." },
  { name: "Landscape Elements", img: archFacade, text: "Outdoor benches, gates, fencing, sculpture bases and garden structures engineered to withstand the elements." },
  { name: "Signage & Letters", img: featureCnc, text: "Built-up channel letters, illuminated signage and 3D logo installations finished to brand-standard colours and textures." },
];

const materials = ["Mild Steel", "Stainless Steel 304/316", "Aluminium", "COR-TEN Weathering Steel", "Brass", "Copper", "Aluminium Composite"];
const finishes = ["Powder Coating", "PVDF", "Anodising", "Mirror Polish", "Brushed Satin", "Antique Patina", "PU / Epoxy Paint"];

function ArchitecturalPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <PageHero
        image={archFacade}
        eyebrow="Architectural"
        title="Metal that elevates architecture."
        subtitle="Bespoke laser-cut facades, screens, railings and installations — engineered with architects, built to outlast the building."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <article key={p.name} className="group overflow-hidden rounded-md bg-card shadow-sm ring-1 ring-border transition hover:shadow-lg">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.img} alt={p.name} width={600} height={450} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div className="rounded-md bg-card p-8 shadow-sm ring-1 ring-border">
            <h3 className="text-xl font-bold uppercase tracking-wide">Materials</h3>
            <div className="mt-2 h-0.5 w-10 bg-accent" />
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {materials.map((m) => <li key={m} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{m}</li>)}
            </ul>
          </div>
          <div className="rounded-md bg-card p-8 shadow-sm ring-1 ring-border">
            <h3 className="text-xl font-bold uppercase tracking-wide">Finishes</h3>
            <div className="mt-2 h-0.5 w-10 bg-accent" />
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {finishes.map((f) => <li key={f} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{f}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <QuoteSection />
      <Footer />
    </div>
  );
}