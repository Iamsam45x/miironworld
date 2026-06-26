import { useState } from "react";
import { SITE } from "@/lib/site";

export function QuoteForm({ compact = false, defaultService = "" }: { compact?: boolean; defaultService?: string }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className={`rounded-md bg-card p-6 text-foreground shadow-xl ring-1 ring-border md:p-8 ${compact ? "" : ""}`}
    >
      <h3 className="text-xl font-bold">Get a Free Quote</h3>
      <p className="mt-1 text-sm text-muted-foreground">We respond within one business day. Or call <a className="text-accent hover:underline" href={SITE.phoneHref}>{SITE.phone}</a>.</p>
      {submitted ? (
        <div className="mt-6 rounded-sm bg-accent/10 p-4 text-sm text-foreground">
          Thanks — your enquiry has been received. Our team will reach out shortly.
        </div>
      ) : (
        <div className="mt-6 grid gap-3">
          <div className={compact ? "grid gap-3" : "grid gap-3 md:grid-cols-2"}>
            <input required type="text" placeholder="Full name" className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            <input required type="tel" placeholder="Phone number" className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
          </div>
          <div className={compact ? "grid gap-3" : "grid gap-3 md:grid-cols-2"}>
            <input required type="email" placeholder="Email address" className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            <input type="text" placeholder="Company" className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
          </div>
          <select defaultValue={defaultService} className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary">
            <option value="">Service required</option>
            <option>Custom Metal Fabrication</option>
            <option>Structural Metal Works</option>
            <option>Gates &amp; Railings</option>
            <option>Industrial Fabrication</option>
            <option>Decorative Metal Solutions</option>
            <option>Custom Metal Design &amp; Manufacturing</option>
          </select>
          <textarea rows={4} placeholder="Tell us about your project — material, quantity, timeline" className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
          <button type="submit" className="mt-2 rounded-sm bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-accent-foreground transition hover:brightness-110">
            Request Quote →
          </button>
        </div>
      )}
    </form>
  );
}

export function QuoteSection() {
  return (
    <section id="quote" className="relative isolate overflow-hidden bg-primary py-20 text-primary-foreground">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/70" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Start a Project</span>
          <h2 className="mt-3 text-3xl font-bold md:text-5xl">Get a free quote in 24 hours.</h2>
          <p className="mt-6 max-w-md text-primary-foreground/80">
            Tell us about your project — custom gates, railings, structural works, or any metal fabrication need. We'll respond with pricing and timeline.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-accent-foreground transition hover:brightness-110">
              Call {SITE.phone}
            </a>
            <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white backdrop-blur transition hover:bg-white/10">
              WhatsApp Us
            </a>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}