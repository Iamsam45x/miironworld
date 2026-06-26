import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { QuoteSection } from "@/components/site/QuoteForm";
import heroInfra from "@/assets/hero-infra.jpg";
import heroWarehouse from "@/assets/hero-warehouse.jpg";
import heroLaser from "@/assets/hero-laser.jpg";
import featureCnc from "@/assets/feature-cnc.jpg";
import featureParts from "@/assets/feature-parts.jpg";
import serviceWelding from "@/assets/service-welding.jpg";
import featureExport from "@/assets/feature-export.jpg";

export const Route = createFileRoute("/infrastructure")({
  head: () => ({
    meta: [
      { title: "Infrastructure & Capabilities — MI IRON WORLD" },
      { name: "description", content: "Our fabrication facility equipped with modern machinery for custom metal fabrication, structural works, gates, railings and decorative metal solutions." },
      { property: "og:title", content: "Infrastructure & Capabilities — MI IRON WORLD" },
      { property: "og:description", content: "Modern fabrication facility for custom metal solutions." },
      { property: "og:image", content: heroInfra },
    ],
  }),
  component: InfrastructurePage,
});

const services = [
  { name: "Custom Metal Fabrication", description: "Bespoke metal solutions designed and manufactured to your exact specifications.", img: heroWarehouse },
  { name: "Welding & Assembly", description: "Professional MIG, TIG, and arc welding with precision assembly and finishing.", img: serviceWelding },
  { name: "Metal Cutting & Shaping", description: "Accurate metal cutting, bending, and shaping using modern tools and techniques.", img: heroInfra },
];

function InfrastructurePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <PageHero
        image={heroInfra}
        eyebrow="Infrastructure"
        title="Modern facility. Skilled craftsmen. Quality results."
        subtitle="Our fabrication facility is equipped with modern tools and staffed by experienced metal craftsmen dedicated to delivering excellence."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
          <h2 className="text-3xl font-bold uppercase tracking-wide md:text-4xl">Our Capabilities</h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-accent" />
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((p) => (
            <article key={p.name} className="overflow-hidden rounded-md bg-card shadow-sm ring-1 ring-border">
              <img src={p.img} alt={p.name} width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
            </article>
          ))}
        </div>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Our Workshop</h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-accent" />
          <p className="mt-6 text-muted-foreground">
            Located at Shop No. 14-8-100/B, Safdar Nagar, Allapur, Hyderabad — our workshop is equipped with modern fabrication tools to handle projects of all sizes. We welcome visitors to see our facility and discuss your requirements in person.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-4">
          {[
            { img: heroLaser, t: "Design" },
            { img: featureCnc, t: "Fabrication" },
            { img: featureParts, t: "Finishing" },
            { img: featureExport, t: "Delivery" },
          ].map((g) => (
            <div key={g.t} className="group relative overflow-hidden rounded-md ring-1 ring-border">
              <img src={g.img} alt={g.t} width={600} height={600} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/85 to-transparent p-5">
                <h3 className="text-base font-bold uppercase tracking-wide text-white">{g.t}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <QuoteSection />
      <Footer />
    </div>
  );
}