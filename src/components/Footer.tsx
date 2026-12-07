import { Link } from "react-router-dom";
import { site } from "../data/content";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-charcoal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-display text-3xl font-semibold text-white">AURUM</div>
            <div className="text-xs uppercase tracking-[0.35em] text-gold mt-1">Athletics</div>
            <p className="mt-4 text-sm leading-relaxed text-white/60 max-w-xs">
              A premium fitness destination where craftsmanship meets performance — strength, conditioning, and
              coaching under one roof.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">Programs & Facilities</Link></li>
              <li><Link to="/membership" className="hover:text-white transition-colors">Membership Plans</Link></li>
              <li><Link to="/trainers" className="hover:text-white transition-colors">Trainers & Transformations</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact & Location</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold mb-4">Visit</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>{site.address}</li>
              <li><a href={`tel:${site.phoneRaw}`} className="hover:text-white transition-colors">{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className="hover:text-white transition-colors">{site.email}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-white/90">{h.time}</span>
                </li>
              ))}
            </ul>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-crimson-light hover:text-gold transition-colors"
            >
              Direct WhatsApp Inquiry →
            </a>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="tracking-wider uppercase">Strength · Discipline · Distinction</p>
        </div>
      </div>
    </footer>
  );
}