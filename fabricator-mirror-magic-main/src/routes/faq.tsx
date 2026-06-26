import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { QuoteSection } from "@/components/site/QuoteForm";
import featureCnc from "@/assets/feature-cnc.jpg";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — MI IRON WORLD" },
      { name: "description", content: "Answers to common questions about custom metal fabrication, services, materials, and working with MI IRON WORLD." },
      { property: "og:title", content: "Frequently Asked Questions — MI IRON WORLD" },
      { property: "og:description", content: "Common questions about our metal fabrication services and process." },
      { property: "og:image", content: featureCnc },
    ],
  }),
  component: FaqPage,
});

const faqs = [
  { q: "What services does MI IRON WORLD offer?", a: "We offer custom metal fabrication, structural metal works, gates & railings, industrial fabrication, decorative metal solutions, and custom metal design & manufacturing. We handle residential, commercial, and industrial projects of all sizes." },
  { q: "Do you work with residential clients?", a: "Yes. We serve residential, commercial, and industrial clients. From custom gates and railings for homes to large-scale structural projects for businesses — no project is too big or too small." },
  { q: "What metals do you work with?", a: "We work with mild steel, stainless steel, aluminium, and other metals depending on project requirements. We'll recommend the best material for your specific application and budget." },
  { q: "Can I get a custom design made?", a: "Absolutely. We specialize in custom metal design and manufacturing. Share your idea, sketch, or reference image, and we'll design and fabricate it to your exact specifications." },
  { q: "How do I get a quote?", a: "Fill the quote form on any page, email your requirements to mi.ironworld@gmail.com, or message us on WhatsApp. We'll provide a detailed quotation within one business day." },
  { q: "What is your service area?", a: "We are based in Hyderabad, Telangana and serve clients across the region. Contact us to discuss your project location and requirements." },
  { q: "Can I visit your workshop?", a: "Yes. We welcome visitors to our facility at Shop No. 14-8-100/B, Safdar Nagar, Allapur, Hyderabad. Schedule a visit via the contact form or call us directly." },
  { q: "How long does a typical project take?", a: "Lead times vary depending on the scope and complexity of the project. Contact us with your requirements and timeline, and we'll provide a realistic delivery schedule." },
  { q: "Do you provide installation services?", a: "Yes, we can provide installation services for gates, railings, structural works, and other fabricated products. Discuss installation requirements when you request your quote." },
  { q: "How can I contact you?", a: "You can call Mohammed Irfan at +91 9246261404 or Mohd Mutahar at +91 9515246324. Email us at mi.ironworld@gmail.com or visit our workshop in Safdar Nagar, Allapur, Hyderabad." },
];

function FaqPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <PageHero
        image={featureCnc}
        eyebrow="FAQ"
        title="Answers to your questions."
        subtitle="The most common questions our clients ask about our custom metal fabrication services."
      />

      <section className="py-20">
        <div className="mx-auto max-w-3xl space-y-3 px-6">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group rounded-md border border-border bg-card p-5 shadow-sm">
              <summary className="cursor-pointer list-none text-base font-semibold text-foreground transition group-open:text-accent">
                <span className="mr-3 text-accent">{String(i + 1).padStart(2, "0")}.</span>
                {f.q}
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <QuoteSection />
      <Footer />
    </div>
  );
}