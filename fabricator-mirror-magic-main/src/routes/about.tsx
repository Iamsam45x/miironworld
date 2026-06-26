import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { QuoteSection } from "@/components/site/QuoteForm";
import heroWarehouse from "@/assets/hero-warehouse.jpg";
import featureParts from "@/assets/feature-parts.jpg";
import featureCnc from "@/assets/feature-cnc.jpg";
import featureExport from "@/assets/feature-export.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — MI IRON WORLD" },
      { name: "description", content: "MI IRON WORLD specializes in custom metal fabrication, structural works, gates & railings, and decorative metal solutions." },
      { property: "og:title", content: "About MI IRON WORLD" },
      { property: "og:description", content: "Custom metals crafted brilliance — innovative metal fabrication solutions for every project." },
      { property: "og:image", content: heroWarehouse },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: "100+", label: "Projects Completed" },
  { value: "50+", label: "Happy Clients" },
  { value: "10+", label: "Years of Experience" },
  { value: "100%", label: "Client Satisfaction" },
];

const values = [
  { title: "Quality Craftsmanship", text: "Every piece is crafted with precision and attention to detail, ensuring durable and beautiful metalwork." },
  { title: "Custom Solutions", text: "We design and manufacture custom metal products tailored to your specific requirements and vision." },
  { title: "Timely Delivery", text: "We respect your deadlines and ensure every project is completed on time, every time." },
  { title: "Customer Partnership", text: "We work closely with you from concept to completion, ensuring your vision comes to life exactly as imagined." },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <PageHero
        image={heroWarehouse}
        eyebrow="About MI IRON WORLD"
        title="Custom Metals Crafted Brilliance"
        subtitle="Innovative metal fabrication solutions delivering high-quality craftsmanship for residential, commercial, and industrial projects."
      />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Our Story</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">From vision to reality in metal.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              MI IRON WORLD is a fabrication industry specializing in custom metal solutions. We design and manufacture bold, functional, and stylish metal products tailored to customer requirements. Our journey is built on a passion for metalworking and a commitment to delivering excellence.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We are creators of innovative metal fabrication solutions, delivering high-quality craftsmanship for residential, commercial, and industrial projects. From custom gates and railings to structural metal works and decorative installations — every project reflects our dedication to quality and customer satisfaction.
            </p>
          </div>
          <img src={featureParts} alt="Precision sheet metal parts" width={1024} height={1024} loading="lazy" className="rounded-md object-cover shadow-xl ring-1 ring-border" />
        </div>
      </section>

      <section className="bg-primary py-16 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl font-bold text-accent md:text-5xl">{s.value}</div>
              <div className="mt-2 text-sm uppercase tracking-wide text-primary-foreground/80">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold uppercase tracking-wide md:text-4xl">What We Stand For</h2>
            <div className="mx-auto mt-4 h-1 w-16 bg-accent" />
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="rounded-md bg-card p-7 shadow-sm ring-1 ring-border">
                <h3 className="text-lg font-bold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3">
          {[
            { img: featureCnc, title: "Mission", text: "To deliver exceptional custom metal solutions that bring our clients' visions to life." },
            { img: featureParts, title: "Vision", text: "To be the most trusted metal fabrication partner for residential, commercial, and industrial projects." },
            { img: featureExport, title: "Promise", text: "Quality craftsmanship. On-time delivery. Competitive pricing. Every single time." },
          ].map((v) => (
            <article key={v.title} className="overflow-hidden rounded-md bg-card shadow-sm ring-1 ring-border">
              <img src={v.img} alt="" width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <h3 className="text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <QuoteSection />
      <Footer />
    </div>
  );
}