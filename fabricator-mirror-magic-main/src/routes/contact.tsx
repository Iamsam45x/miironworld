import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { QuoteForm } from "@/components/site/QuoteForm";
import { SITE } from "@/lib/site";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import heroEngineering from "@/assets/hero-engineering.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — MI IRON WORLD" },
      { name: "description", content: "Get in touch with MI IRON WORLD for custom metal fabrication, quotes, or enquiries. Call, WhatsApp or email — we respond within one business day." },
      { property: "og:title", content: "Contact MI IRON WORLD" },
      { property: "og:description", content: "Call, WhatsApp or email — we respond within one business day." },
      { property: "og:image", content: heroEngineering },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <PageHero
        image={heroEngineering}
        eyebrow="Contact"
        title="Let's build something amazing."
        subtitle="Share your requirements, discuss your project, or simply ask a question — our team responds within one business day."
      />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="rounded-md bg-card p-6 shadow-sm ring-1 ring-border">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-accent/15 text-accent"><Phone className="h-5 w-5" /></div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide">Call Us</h3>
                  <p className="mt-1 text-sm font-semibold text-foreground">Mohammed Irfan</p>
                  <a href={SITE.phoneHref} className="block text-lg font-semibold text-foreground hover:text-accent">{SITE.phone}</a>
                  <p className="mt-2 text-sm font-semibold text-foreground">Mohd Mutahar</p>
                  <a href="tel:+919515246324" className="block text-lg font-semibold text-foreground hover:text-accent">+91 9515246324</a>
                  <p className="mt-1 text-xs text-muted-foreground">Mon–Sat, 9:00 AM – 7:00 PM IST</p>
                </div>
              </div>
            </div>
            <div className="rounded-md bg-card p-6 shadow-sm ring-1 ring-border">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#25D366]/15 text-[#25D366]"><MessageCircle className="h-5 w-5" /></div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide">WhatsApp</h3>
                  <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="mt-1 block text-lg font-semibold text-foreground hover:text-accent">Chat with our team</a>
                  <p className="mt-1 text-xs text-muted-foreground">Fastest way to share drawings and samples.</p>
                </div>
              </div>
            </div>
            <div className="rounded-md bg-card p-6 shadow-sm ring-1 ring-border">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-accent/15 text-accent"><Mail className="h-5 w-5" /></div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide">Email</h3>
                  <a href={`mailto:${SITE.email}`} className="mt-1 block text-lg font-semibold text-foreground hover:text-accent">{SITE.email}</a>
                  <p className="mt-1 text-xs text-muted-foreground">For RFQs, drawings and NDAs.</p>
                </div>
              </div>
            </div>
            <div className="rounded-md bg-card p-6 shadow-sm ring-1 ring-border">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-accent/15 text-accent"><MapPin className="h-5 w-5" /></div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide">Visit Us</h3>
                  <p className="mt-1 text-sm text-foreground">{SITE.address}</p>
                  <p className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />Plant tours by appointment</p>
                </div>
              </div>
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-md ring-1 ring-border">
            <iframe
              title="MI IRON WORLD Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=73.74%2C18.50%2C73.96%2C18.62&amp;layer=mapnik"
              className="h-[360px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}