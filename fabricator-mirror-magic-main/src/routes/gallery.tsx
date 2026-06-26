import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { QuoteSection } from "@/components/site/QuoteForm";
import heroLaser from "@/assets/hero-laser.jpg";
import heroRobots from "@/assets/hero-robots.jpg";
import heroWarehouse from "@/assets/hero-warehouse.jpg";
import heroInfra from "@/assets/hero-infra.jpg";
import heroEngineering from "@/assets/hero-engineering.jpg";
import archFacade from "@/assets/arch-facade.jpg";
import featureCnc from "@/assets/feature-cnc.jpg";
import featureParts from "@/assets/feature-parts.jpg";
import featureExport from "@/assets/feature-export.jpg";
import serviceWelding from "@/assets/service-welding.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — MI IRON WORLD" },
      { name: "description", content: "A look at our metal fabrication projects — gates, railings, structural works, decorative installations and more from MI IRON WORLD." },
      { property: "og:title", content: "Gallery — MI IRON WORLD" },
      { property: "og:description", content: "Project highlights showcasing our custom metal fabrication work." },
      { property: "og:image", content: heroRobots },
    ],
  }),
  component: GalleryPage,
});

const items: { src: string; cat: string; title: string }[] = [
  { src: heroLaser, cat: "Fabrication", title: "Custom metal fabrication project" },
  { src: heroRobots, cat: "Welding", title: "Professional metal welding" },
  { src: heroWarehouse, cat: "Structural", title: "Structural metal works" },
  { src: heroInfra, cat: "Structural", title: "Industrial fabrication project" },
  { src: heroEngineering, cat: "Design", title: "Custom metal design" },
  { src: archFacade, cat: "Architectural", title: "Decorative metal installation" },
  { src: featureCnc, cat: "Fabrication", title: "Precision metal fabrication" },
  { src: featureParts, cat: "Finishing", title: "Metal finishing and coating" },
  { src: featureExport, cat: "Gates", title: "Custom gate fabrication" },
  { src: serviceWelding, cat: "Welding", title: "Metal welding and assembly" },
  { src: featureCnc, cat: "Railings", title: "Staircase railing installation" },
  { src: archFacade, cat: "Architectural", title: "Decorative jali screen" },
];

const categories = ["All", "Fabrication", "Welding", "Gates", "Railings", "Architectural", "Structural"];

function GalleryPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <PageHero
        image={heroRobots}
        eyebrow="Gallery"
        title="Our work speaks for itself."
        subtitle="A glimpse at the custom metal projects we've delivered — from gates and railings to structural and decorative installations."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <span key={c} className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{c}</span>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {items.map((it, i) => (
              <figure key={i} className="group relative overflow-hidden rounded-md ring-1 ring-border">
                <img src={it.src} alt={it.title} width={600} height={600} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
                <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent">{it.cat}</span>
                  <span className="mt-1 text-sm font-semibold text-white">{it.title}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection />
      <Footer />
    </div>
  );
}