import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { images, programs, plans, reviews, site } from "../data/content";

export function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden grain">
        <img
          src={images.hero}
          alt="AURUM Athletics premium gym interior"
          className="absolute inset-0 h-full w-full object-cover hero-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 pt-32 w-full">
          <Reveal>
            <p className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm font-semibold mb-4">
              Premium Fitness & Performance
            </p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-semibold leading-[0.95] max-w-4xl">
              Where Discipline
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold to-crimson-light">
                Becomes Distinction
              </span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed">
              AURUM Athletics is a sanctuary for strength, conditioning, and transformation — featuring
              world-class equipment, certified coaching, and luxury facilities crafted for those who demand more
              from every rep.
            </p>
          </Reveal>
          <Reveal delay={3} className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/membership"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-crimson to-crimson-light px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_10px_30px_rgba(177,18,38,0.35)] hover:shadow-[0_14px_40px_rgba(177,18,38,0.5)] hover:-translate-y-0.5 transition-all duration-300"
            >
              Explore Memberships
            </Link>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-gold/50 bg-black/30 backdrop-blur px-7 py-3.5 text-sm sm:text-base font-semibold text-gold hover:bg-gold hover:text-black transition-all duration-300"
            >
              WhatsApp Inquiry
            </a>
          </Reveal>
          <Reveal delay={4} className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl">
            {[
              { k: "15,000+", v: "Sq Ft Facility" },
              { k: "40+", v: "Weekly Classes" },
              { k: "12", v: "Certified Coaches" },
              { k: "5AM–11PM", v: "Weekday Access" },
            ].map((s) => (
              <div key={vKey(s.v)} className="border-l border-gold/40 pl-4">
                <div className="text-xl sm:text-2xl font-display font-semibold text-white">{s.k}</div>
                <div className="text-xs uppercase tracking-widest text-white/50 mt-1">{s.v}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Marquee */}
      <div className="border-y border-white/10 bg-charcoal py-4 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap text-sm sm:text-base uppercase tracking-[0.35em] text-white/50">
          <span className="mx-6">Strength Training</span><span className="text-gold">•</span>
          <span className="mx-6">Free Weights & Racks</span><span className="text-gold">•</span>
          <span className="mx-6">Cardio Performance</span><span className="text-gold">•</span>
          <span className="mx-6">Functional HIIT</span><span className="text-gold">•</span>
          <span className="mx-6">Group Fitness</span><span className="text-gold">•</span>
          <span className="mx-6">Personal Coaching</span><span className="text-gold">•</span>
          <span className="mx-6">Luxury Facilities</span><span className="text-gold">•</span>
          <span className="mx-6">Strength Training</span><span className="text-gold">•</span>
          <span className="mx-6">Free Weights & Racks</span><span className="text-gold">•</span>
          <span className="mx-6">Cardio Performance</span><span className="text-gold">•</span>
          <span className="mx-6">Functional HIIT</span><span className="text-gold">•</span>
          <span className="mx-6">Group Fitness</span><span className="text-gold">•</span>
          <span className="mx-6">Personal Coaching</span><span className="text-gold">•</span>
          <span className="mx-6">Luxury Facilities</span>
        </div>
      </div>

      {/* Intro */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative">
              <img src={images.strength2} alt="Strength training racks and barbells" className="rounded-2xl object-cover w-full h-[420px] sm:h-[520px]" />
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-charcoal/95 backdrop-blur border border-gold/30 rounded-xl p-5 shadow-2xl max-w-[240px]">
                <p className="font-display text-2xl text-gold">Crafted for Results</p>
                <p className="text-sm text-white/60 mt-1">Every zone, program, and detail designed to elevate your training experience.</p>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">The AURUM Standard</p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold mt-3 leading-tight">
                An Editorial Approach to <span className="text-crimson-light">Modern Fitness</span>
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <p className="mt-5 text-white/70 leading-relaxed">
                We blend performance science with refined design — from our calibrated strength floor and
                high-energy HIIT turf to restorative amenities and expert coaching. Whether you’re chasing a
                new personal record, sustainable fat loss, or total lifestyle change, AURUM provides the
                environment and expertise to make it inevitable.
              </p>
            </Reveal>
            <Reveal delay={2} className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                { t: "Elite Equipment", d: "Olympic racks, calibrated plates, premium cardio & functional rigs." },
                { t: "Certified Coaching", d: "Credentialed trainers delivering personalized, evidence-based guidance." },
                { t: "Hygienic Facilities", d: "Immaculate locker rooms, private showers, and rigorous cleanliness." },
                { t: "Community & Culture", d: "Motivating classes and a culture built on discipline and respect." },
              ].map((f) => (
                <div key={f.t} className="rounded-xl border border-white/10 bg-white/5 p-4 hover:border-gold/30 hover:bg-white/[0.07] transition-all duration-300">
                  <h3 className="font-semibold text-white">{f.t}</h3>
                  <p className="text-sm text-white/60 mt-1">{f.d}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-20 sm:py-28 bg-charcoal/50 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <div>
              <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Programs & Facilities</p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold mt-3">Train Every Dimension</h2>
            </div>
            <Link to="/programs" className="text-gold hover:text-gold-light font-semibold transition-colors">View all programs →</Link>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {programs.slice(0, 3).map((p, i) => (
              <Reveal key={p.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink h-full">
                  <div className="relative h-60 overflow-hidden">
                    <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed">{p.caption}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Teaser */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Membership</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold mt-3">Plans Designed for Commitment</h2>
            <p className="mt-4 text-white/65">From flexible monthly access to our all-inclusive Annual Elite, choose the tier that matches your ambition.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((p, i) => (
              <Reveal key={p.name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className={`relative h-full rounded-2xl border p-6 flex flex-col ${p.featured ? 'border-gold/50 bg-gradient-to-b from-gold/10 to-transparent shadow-[0_0_60px_rgba(200,169,81,0.08)]' : 'border-white/10 bg-white/5'}`}>
                  {p.featured && <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">Most Valued</span>}
                  <h3 className="font-display text-2xl font-semibold mt-1">{p.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white">{p.price}</span>
                    <span className="text-sm text-white/50">{p.period}</span>
                  </div>
                  <p className="mt-3 text-sm text-white/60">{p.description}</p>
                  <ul className="mt-5 space-y-2 text-sm text-white/75 flex-1">
                    {p.inclusions.slice(0, 4).map((inc) => (
                      <li key={inc} className="flex gap-2"><span className="text-gold mt-0.5">✓</span><span>{inc}</span></li>
                    ))}
                    {p.inclusions.length > 4 && <li className="text-white/40 text-xs">+ {p.inclusions.length - 4} more inclusions</li>}
                  </ul>
                  <Link to="/membership" className={`mt-6 inline-flex justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${p.featured ? 'bg-gold text-black hover:bg-gold-light' : 'border border-white/20 text-white hover:border-gold/50 hover:text-gold'}`}>View details</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-charcoal to-ink border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Member Voices</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold mt-3">Real Reviews, Real Results</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={(i + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-gold/30 transition-colors">
                  <div className="flex gap-1 text-gold mb-4" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }).map((_, j) => <span key={j}>★</span>)}
                  </div>
                  <p className="text-white/80 leading-relaxed">“{r.text}”</p>
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-xs text-gold/80 uppercase tracking-wider mt-1">{r.plan}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <img src={images.hiit} alt="HIIT training zone" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold">Begin Your Transformation at AURUM</h2>
            <p className="mt-4 text-white/70 max-w-2xl mx-auto">Tour our facility, meet our coaches, and find the membership or training plan built around your goals.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-black hover:bg-gold-light transition-colors">Book a Visit</Link>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white hover:border-gold hover:text-gold transition-colors">Chat on WhatsApp</a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function vKey(v: string) { return v; }