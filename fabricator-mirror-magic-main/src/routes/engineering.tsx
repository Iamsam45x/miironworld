import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { QuoteSection } from "@/components/site/QuoteForm";
import heroEngineering from "@/assets/hero-engineering.jpg";
import featureParts from "@/assets/feature-parts.jpg";
import featureCnc from "@/assets/feature-cnc.jpg";
import featureExport from "@/assets/feature-export.jpg";
import serviceWelding from "@/assets/service-welding.jpg";
import heroLaser from "@/assets/hero-laser.jpg";
import heroRobots from "@/assets/hero-robots.jpg";
import archFacade from "@/assets/arch-facade.jpg";

export const Route = createFileRoute("/engineering")({
  head: () => ({
    meta: [
      { title: "Industries We Serve — MI IRON WORLD" },
      { name: "description", content: "Custom metal fabrication solutions for residential, commercial, industrial, architectural, and infrastructure projects." },
      { property: "og:title", content: "Industries We Serve — MI IRON WORLD" },
      { property: "og:description", content: "Versatile metal fabrication solutions for every sector." },
      { property: "og:image", content: heroEngineering },
    ],
  }),
  component: EngineeringPage,
});

const industries = [
  { name: "Residential", img: featureParts, text: "Custom gates, railings, staircases, balconies, grills, and decorative metal elements for homes and apartments." },
  { name: "Commercial", img: serviceWelding, text: "Metal fabrication for offices, retail spaces, showrooms, and commercial complexes — including railings, partitions, and signage." },
  { name: "Industrial", img: heroLaser, text: "Heavy-duty structural fabrication, machine bases, safety guards, storage systems, and industrial equipment frames." },
  { name: "Architectural", img: heroRobots, text: "Laser-cut facades, jali screens, metal ceilings, pergolas, and bespoke architectural metal installations." },
  { name: "Infrastructure", img: featureCnc, text: "Structural metal works for bridges, walkways, canopies, shelters, and public infrastructure projects." },
  { name: "Hospitality", img: featureExport, text: "Custom metal furniture, light fixtures, decorative screens, and accent pieces for hotels, restaurants, and resorts." },
];

function EngineeringPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <PageHero
        image={heroEngineering}
        eyebrow="Industries"
        title="Metal solutions for every sector."
        subtitle="Versatile metal fabrication services serving residential, commercial, industrial, architectural, and hospitality projects."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {industries.map((ind) => (
              <article key={ind.name} className="group flex flex-col overflow-hidden rounded-md bg-card shadow-sm ring-1 ring-border transition hover:shadow-lg md:flex-row">
                <div className="md:w-1/2 overflow-hidden">
                  <img src={ind.img} alt={ind.name} width={600} height={600} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
                </div>
                <div className="flex flex-col justify-center p-6 md:w-1/2">
                  <h3 className="text-lg font-bold uppercase tracking-wide">{ind.name}</h3>
                  <div className="mt-2 h-0.5 w-10 bg-accent" />
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{ind.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Quality. Craftsmanship. Trust.</h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-accent" />
          <p className="mt-6 text-muted-foreground">
            Every project we deliver is backed by our commitment to quality craftsmanship, attention to detail, and customer satisfaction.
          </p>
        </div>
      </section>

      <QuoteSection />
      <Footer />
    </div>
  );
}