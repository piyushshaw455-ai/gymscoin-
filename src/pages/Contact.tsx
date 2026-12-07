import { useState } from "react";
import type { FormEvent } from "react";
import { Reveal } from "../components/Reveal";
import { site, images } from "../data/content";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "Membership Inquiry", message: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <img src={images.heroAlt} alt="AURUM Athletics facility" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Contact & Location</p>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold mt-3 max-w-3xl">Visit AURUM Athletics</h1>
            <p className="mt-5 max-w-2xl text-white/70 text-lg leading-relaxed">
              Book a tour, inquire about memberships, or connect with our team directly. We’re here to help you
              start strong.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-crimson to-crimson-light px-6 py-3 font-semibold text-white hover:shadow-[0_14px_40px_rgba(177,18,38,0.4)] transition-all">
                <WAIcon className="h-5 w-5" /> Direct WhatsApp Inquiry
              </a>
              <a href={`tel:${site.phoneRaw}`} className="inline-flex items-center rounded-full border border-gold/40 px-6 py-3 font-semibold text-gold hover:bg-gold/10 transition-colors">
                Call {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-charcoal/70 p-6">
                <h2 className="font-display text-2xl font-semibold mb-4">Location Details</h2>
                <p className="text-white/70 leading-relaxed">{site.address}</p>
                <div className="mt-4 space-y-2 text-sm">
                  <p><span className="text-white/50">Phone:</span> <a href={`tel:${site.phoneRaw}`} className="text-white hover:text-gold transition-colors">{site.phone}</a></p>
                  <p><span className="text-white/50">Email:</span> <a href={`mailto:${site.email}`} className="text-white hover:text-gold transition-colors">{site.email}</a></p>
                </div>
                <a href={site.mapLink} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-gold hover:text-gold-light transition-colors">Open in Google Maps →</a>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className="rounded-2xl border border-white/10 bg-charcoal/70 p-6">
                <h2 className="font-display text-2xl font-semibold mb-4">Exact Operating Hours</h2>
                <ul className="space-y-3">
                  {site.hours.map((h) => (
                    <li key={h.day} className="flex items-center justify-between gap-4 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                      <span className="text-white/70">{h.day}</span>
                      <span className="font-semibold text-white">{h.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-white/50">Holiday hours may vary. Contact us for updates.</p>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent p-6">
                <h3 className="font-display text-xl font-semibold">Quick Connect</h3>
                <p className="text-sm text-white/65 mt-2">Get instant answers about memberships, programs, and tours via WhatsApp.</p>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-black hover:bg-gold-light transition-colors pulse-gold">
                  <WAIcon className="h-4 w-4" /> Chat Now
                </a>
              </div>
            </Reveal>
          </div>

          {/* Form + Map */}
          <div className="lg:col-span-3 space-y-6">
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-charcoal/70 p-6 sm:p-8">
                <h2 className="font-display text-3xl font-semibold">Inquiry Form</h2>
                <p className="text-white/60 mt-2">Tell us about your goals and we’ll get back to you promptly.</p>
                {submitted ? (
                  <div className="mt-8 rounded-xl border border-gold/30 bg-gold/10 p-6 text-center">
                    <div className="text-3xl mb-2">✓</div>
                    <h3 className="font-display text-2xl font-semibold text-gold">Thank You, {form.name || 'Member'}!</h3>
                    <p className="text-white/70 mt-2">Your inquiry has been received. Our team will contact you shortly. For immediate assistance, reach us on WhatsApp.</p>
                    <a href={site.whatsapp} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-light">Open WhatsApp →</a>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="mt-6 grid sm:grid-cols-2 gap-4">
                    <Field label="Full Name" required>
                      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="Your name" />
                    </Field>
                    <Field label="Email Address" required>
                      <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} placeholder="you@example.com" />
                    </Field>
                    <Field label="Phone Number">
                      <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} placeholder="+1 (555) 000-0000" />
                    </Field>
                    <Field label="Interest">
                      <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className={inputCls}>
                        <option>Membership Inquiry</option>
                        <option>Personal Training</option>
                        <option>Group Fitness Classes</option>
                        <option>Facility Tour</option>
                        <option>Corporate / Group Rates</option>
                      </select>
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Message" required>
                        <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputCls} placeholder="Tell us about your fitness goals or questions..." />
                      </Field>
                    </div>
                    <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mt-2">
                      <p className="text-xs text-white/45">By submitting, you agree to be contacted by AURUM Athletics regarding your inquiry.</p>
                      <button type="submit" className="inline-flex justify-center rounded-full bg-gradient-to-r from-crimson to-crimson-light px-7 py-3 font-semibold text-white hover:shadow-[0_14px_40px_rgba(177,18,38,0.4)] hover:-translate-y-0.5 transition-all duration-300">
                        Send Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="rounded-2xl border border-white/10 bg-charcoal/70 overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-white/10">
                  <div>
                    <h2 className="font-display text-2xl font-semibold">Interactive Map</h2>
                    <p className="text-sm text-white/55">{site.address}</p>
                  </div>
                  <a href={site.mapLink} target="_blank" rel="noreferrer" className="text-sm font-semibold text-gold hover:text-gold-light">Directions →</a>
                </div>
                <div className="aspect-[16/10] sm:aspect-[16/9] w-full">
                  <iframe
                    title="AURUM Athletics Location"
                    src={site.mapEmbed}
                    className="h-full w-full border-0 grayscale-[20%] contrast-[1.05]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

const inputCls = "w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/20 transition-colors";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-white/80 mb-1.5">{label}{required && <span className="text-crimson-light"> *</span>}</span>
      {children}
    </label>
  );
}

function WAIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden>
      <path d="M19.11 17.53c-.27-.14-1.6-.79-1.84-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.64 1.11 2.82c.14.18 1.93 2.95 4.68 4.14.65.28 1.16.45 1.56.58.66.21 1.25.18 1.72.11.53-.08 1.6-.65 1.82-1.29.23-.63.23-1.17.16-1.29-.07-.11-.25-.18-.52-.32zM16.02 5.33c-5.88 0-10.66 4.78-10.66 10.66 0 1.88.49 3.72 1.43 5.34l-1.52 5.56 5.69-1.49a10.6 10.6 0 0 0 5.06 1.29h.01c5.88 0 10.66-4.78 10.66-10.66 0-2.85-1.11-5.52-3.13-7.54a10.58 10.58 0 0 0-7.54-3.16zm0 19.5h-.01a8.84 8.84 0 0 1-4.51-1.24l-.32-.19-3.38.89.9-3.29-.21-.34a8.84 8.84 0 1 1 7.53 4.17z" />
    </svg>
  );
}