import { Reveal } from "../components/Reveal";
import { trainers, transformations, reviews, images, site } from "../data/content";

export function Trainers() {
  return (
    <div>
      {/* Header */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <img src={images.personal} alt="Personal training session" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Trainers & Transformations</p>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold mt-3 max-w-3xl">Expert Coaches. Proven Transformations.</h1>
            <p className="mt-5 max-w-2xl text-white/70 text-lg leading-relaxed">
              Meet our certified coaching team and discover the real stories of members who turned commitment
              into measurable, lasting change at AURUM Athletics.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Trainers */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12">
            <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Certified Coaching Team</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold mt-3">Train With the Best</h2>
            <p className="mt-4 text-white/65 max-w-2xl">Our coaches bring accredited credentials, specialized expertise, and a passion for helping you perform at your highest level.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {trainers.map((t, i) => (
              <Reveal key={t.name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="group h-full rounded-2xl border border-white/10 bg-charcoal/60 overflow-hidden hover:border-gold/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-80 overflow-hidden">
                    <img src={t.image} alt={`${t.name} - ${t.role}`} className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-xs uppercase tracking-widest text-gold font-semibold">{t.role}</p>
                      <h3 className="font-display text-2xl font-semibold text-white mt-1">{t.name}</h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-sm text-white/70 leading-relaxed">{t.bio}</p>
                    <div className="mt-4">
                      <p className="text-xs uppercase tracking-widest text-white/50 mb-2">Credentials</p>
                      <div className="flex flex-wrap gap-2">
                        {t.credentials.map((c) => (
                          <span key={c} className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-xs text-gold-light">{c}</span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-xs uppercase tracking-widest text-white/50 mb-2">Specialties</p>
                      <ul className="space-y-1.5 text-sm text-white/75">
                        {t.specialties.map((s) => (
                          <li key={s} className="flex gap-2"><span className="text-crimson-light">•</span>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Transformations */}
      <section className="py-20 sm:py-28 bg-charcoal/50 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Member Transformations</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold mt-3">Stories of Strength & Change</h2>
            <p className="mt-4 text-white/65">Real members, real dedication, real outcomes — guided by expert programming and a culture of accountability.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {transformations.map((t, i) => (
              <Reveal key={t.name} delay={((i % 2) + 1) as 1 | 2}>
                <div className="h-full rounded-2xl border border-white/10 bg-ink overflow-hidden hover:border-gold/30 transition-colors duration-300">
                  <div className="grid sm:grid-cols-[220px,1fr]">
                    <div className="relative h-72 sm:h-full min-h-[280px]">
                      <img src={t.image} alt={`${t.name} transformation`} className="absolute inset-0 h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/70 via-transparent to-transparent" />
                    </div>
                    <div className="p-6 flex flex-col">
                      <div className="inline-flex self-start rounded-full bg-crimson/15 border border-crimson/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-crimson-light mb-3">
                        {t.result}
                      </div>
                      <h3 className="font-display text-2xl font-semibold">{t.name}</h3>
                      <p className="mt-2 text-gold/90 font-display italic text-lg leading-snug">“{t.caption}”</p>
                      <p className="mt-3 text-sm text-white/65 leading-relaxed flex-1">{t.story}</p>
                      <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 gap-2">
                        {t.stats.map((s) => (
                          <div key={s} className="flex items-center gap-2 text-sm text-white/80">
                            <span className="h-1.5 w-1.5 rounded-full bg-gold"></span>{s}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <div>
              <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Real Member Reviews</p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold mt-3">Trusted by Our Community</h2>
            </div>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold text-gold hover:bg-gold/10 transition-colors">
              Speak with a Coach
            </a>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={(i + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 relative overflow-hidden">
                  <div className="absolute -top-4 -right-2 text-7xl font-display text-gold/10">“</div>
                  <div className="flex gap-1 text-gold mb-4" aria-label={`${r.rating} star review`}>
                    {Array.from({ length: r.rating }).map((_, j) => <span key={j}>★</span>)}
                  </div>
                  <p className="text-white/80 leading-relaxed relative z-10">“{r.text}”</p>
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <p className="font-semibold text-white">{r.name}</p>
                    <p className="text-xs uppercase tracking-wider text-gold/80 mt-1">{r.plan}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}