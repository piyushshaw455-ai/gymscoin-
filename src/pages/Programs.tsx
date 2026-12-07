import { Reveal } from "../components/Reveal";
import { programs, images, site } from "../data/content";

export function Programs() {
  return (
    <div>
      {/* Header */}
      <section className="relative py-24 sm:py-32 overflow-hidden grain">
        <img src={images.strength1} alt="Gym equipment showcase" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Programs & Facilities</p>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold mt-3 max-w-3xl">Engineered Spaces for Serious Training</h1>
            <p className="mt-5 max-w-2xl text-white/70 text-lg leading-relaxed">
              Explore our specialized training zones, premium equipment, and expertly designed programs — each
              crafted to deliver performance, safety, and an elevated fitness experience.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Programs Detail */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
          {programs.map((p, i) => (
            <div key={p.title} className={`grid lg:grid-cols-2 gap-10 lg:gap-14 items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <Reveal>
                <div className="group relative overflow-hidden rounded-2xl border border-white/10">
                  <img src={p.image} alt={p.title} className="w-full h-[340px] sm:h-[440px] object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-sm text-white/90 italic font-display text-lg">“{p.caption}”</p>
                  </div>
                </div>
              </Reveal>
              <div>
                <Reveal delay={1}>
                  <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold">0{i + 1}</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">{p.title}</h2>
                  <p className="mt-4 text-white/70 leading-relaxed">{p.description}</p>
                </Reveal>
                <Reveal delay={2}>
                  <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
                        <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-crimson/20 text-crimson-light text-xs">✓</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Equipment Showcase */}
      <section className="py-20 sm:py-28 bg-charcoal/50 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Equipment Showcase</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold mt-3">Training Zones & Visual Highlights</h2>
            <p className="mt-4 text-white/65">A closer look at the spaces and tools that power every session at AURUM.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { img: images.strength3, title: "Free Weights & Racks", caption: "Olympic barbells, power racks, and calibrated plates for progressive strength training." },
              { img: images.cardio, title: "Cardio Machines", caption: "Treadmills, rowers, and endurance equipment with performance tracking." },
              { img: images.hiit2, title: "Functional HIIT Zone", caption: "Battle ropes, turf, and conditioning tools for explosive, high-intensity work." },
              { img: images.group2, title: "Group Fitness Studio", caption: "Spacious studio for coached classes, athletic drills, and community energy." },
              { img: images.personal2, title: "Personal Training Floor", caption: "Dedicated spaces for one-on-one coaching, assessments, and technique work." },
              { img: images.heroAlt, title: "Premium Gym Floor", caption: "A meticulously designed environment where every detail supports performance." },
            ].map((z, i) => (
              <Reveal key={z.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 h-72">
                  <img src={z.img} alt={z.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute bottom-0 p-5">
                    <h3 className="font-display text-2xl font-semibold">{z.title}</h3>
                    <p className="text-sm text-white/70 mt-1">{z.caption}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-crimson to-crimson-light px-7 py-3.5 font-semibold text-white hover:shadow-[0_14px_40px_rgba(177,18,38,0.4)] hover:-translate-y-0.5 transition-all duration-300">
              Ask About Programs on WhatsApp
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}