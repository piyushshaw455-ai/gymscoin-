import { Reveal } from "../components/Reveal";
import { plans, site } from "../data/content";

const comparison = [
  { feature: "Full gym floor & cardio access", values: ["Yes", "Yes", "Yes", "Gym access on session days"] },
  { feature: "Functional & HIIT zone", values: ["Yes", "Yes", "Yes", "Yes"] },
  { feature: "Group fitness classes", values: ["2 / month", "Unlimited", "Unlimited", "—"] },
  { feature: "Personal training sessions", values: ["—", "Assessment only", "2 / month", "10 sessions pack"] },
  { feature: "Guest privileges", values: ["—", "1 / quarter", "Unlimited (weekends)", "—"] },
  { feature: "Locker & towel service", values: ["Standard locker", "Standard locker", "Premium locker + towels", "Standard locker"] },
  { feature: "Progress reviews", values: ["Orientation", "Body comp check-in", "Quarterly reviews", "Per-session tracking"] },
];

export function Membership() {
  return (
    <div>
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-ink to-black" />
        <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(200,169,81,0.25), transparent 35%), radial-gradient(circle at 80% 30%, rgba(177,18,38,0.25), transparent 35%)'}} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Membership Plans</p>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold mt-3">Invest in Your Strongest Self</h1>
            <p className="mt-5 max-w-2xl mx-auto text-white/70 text-lg">
              Transparent tiers with clear inclusions — from flexible monthly access to our signature Annual
              Elite experience and dedicated personal training packs.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28 -mt-10 relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {plans.map((p, i) => (
              <Reveal key={p.name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className={`relative h-full rounded-2xl border p-7 flex flex-col transition-all duration-300 hover:-translate-y-1 ${p.featured ? 'border-gold/60 bg-gradient-to-b from-ash to-charcoal shadow-[0_20px_60px_rgba(200,169,81,0.12)]' : 'border-white/10 bg-charcoal/70 hover:border-white/20'}`}>
                  {p.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-gold to-gold-light px-4 py-1 text-xs font-bold uppercase tracking-wider text-black shadow-lg">
                      Most Valued
                    </div>
                  )}
                  <div className="mb-5">
                    <h2 className="font-display text-3xl font-semibold">{p.name}</h2>
                    <p className="mt-2 text-sm text-white/60 min-h-[48px]">{p.description}</p>
                  </div>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className={`text-4xl font-bold ${p.featured ? 'text-gold' : 'text-white'}`}>{p.price}</span>
                    <span className="text-sm text-white/50">{p.period}</span>
                  </div>
                  <div className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent mb-6" />
                  <ul className="space-y-3 text-sm text-white/80 flex-1">
                    {p.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-3">
                        <span className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${p.featured ? 'bg-gold/20 text-gold' : 'bg-crimson/20 text-crimson-light'}`}>✓</span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`${site.whatsapp}&text=${encodeURIComponent(`Hi AURUM Athletics, I'm interested in the ${p.name} plan. Could you share more details?`)}`.replace('?text=Hi','?text=Hi')}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-8 inline-flex justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${p.featured ? 'bg-gold text-black hover:bg-gold-light hover:shadow-lg' : 'border border-gold/40 text-gold hover:bg-gold/10'}`}
                  >
                    Inquire via WhatsApp
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 sm:py-28 bg-charcoal/40 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">At a Glance</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold mt-3">Compare Inclusions</h2>
          </Reveal>
          <Reveal>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-ink/60">
              <table className="w-full min-w-[720px] text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left">
                    <th className="p-4 sm:p-5 text-white/60 font-medium">Feature</th>
                    {plans.map((p) => (
                      <th key={p.name} className={`p-4 sm:p-5 font-semibold ${p.featured ? 'text-gold' : 'text-white'}`}>
                        {p.name}
                        <div className="text-xs font-normal text-white/40 mt-0.5">{p.price}{p.period}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, idx) => (
                    <tr key={row.feature} className={idx % 2 === 0 ? 'bg-white/[0.02]' : ''}>
                      <td className="p-4 sm:p-5 text-white/80 border-t border-white/5">{row.feature}</td>
                      {row.values.map((v, i) => (
                        <td key={i} className="p-4 sm:p-5 text-white/70 border-t border-white/5">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal className="mt-10 text-center text-white/60 text-sm">
            <p>All memberships include access to impeccably maintained locker and shower hygiene facilities. Corporate and student rates available upon inquiry.</p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold">Not Sure Which Plan Fits?</h2>
            <p className="mt-4 text-white/70">Speak with our concierge team for a personalized recommendation and a guided facility tour.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-gradient-to-r from-crimson to-crimson-light px-7 py-3.5 font-semibold text-white hover:shadow-[0_14px_40px_rgba(177,18,38,0.4)] transition-all">Chat on WhatsApp</a>
              <a href={`tel:${site.phoneRaw}`} className="rounded-full border border-gold/40 px-7 py-3.5 font-semibold text-gold hover:bg-gold/10 transition-colors">Call {site.phone}</a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}