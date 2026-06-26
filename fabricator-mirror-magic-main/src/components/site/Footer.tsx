import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-foreground text-background/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-accent text-accent-foreground font-black">M</div>
            <span className="text-lg font-bold tracking-wider text-background">
              MI<span className="text-accent"> IRON WORLD</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Custom metals crafted brilliance — delivering custom metal fabrication, structural works, and decorative metal solutions.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-background">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-accent">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-background">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><span>{SITE.address}</span></li>
            <li><a href={SITE.phoneHref} className="flex gap-2 hover:text-accent"><Phone className="h-4 w-4 text-accent" />{SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="flex gap-2 hover:text-accent"><Mail className="h-4 w-4 text-accent" />{SITE.email}</a></li>
            <li><a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="flex gap-2 hover:text-accent"><MessageCircle className="h-4 w-4 text-accent" />Chat on WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-background">Certifications</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>ISO 9001:2015 Certified</li>
            <li>EN 15085 Welding Certified</li>
            <li>RDSO Approved Supplier</li>
            <li>MSME Registered</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs md:flex-row">
          <p>© {new Date().getFullYear()} {SITE.brand}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <a href="#" className="hover:text-accent">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}