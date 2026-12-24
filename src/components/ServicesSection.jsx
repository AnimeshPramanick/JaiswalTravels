import { motion } from 'framer-motion'
import { ArrowUpRight, Compass, HeartHandshake, Plane, Route, Users } from 'lucide-react'
import { SERVICES } from '../data/business'

const ICON_MAP = {
  HeartHandshake,
  Users,
  Compass,
  Plane,
  Route,
}

const SERVICE_TO_JOURNEY = {
  'wedding-functions': 'Other',
  'family-group': 'Outstation',
  'tour-holiday': 'Outstation',
  'airport-transfer': 'Airport',
  'local-outstation': 'Local',
}

export function ServicesSection({ onEnquireService }) {
  return (
    <section id="services" className="relative bg-[#06245B] py-16 text-white sm:py-24">
      <div className="navy-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FFC928]">
              <span className="h-[2px] w-7 rounded-full bg-[#FFC928]" />
              Our Services
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Travel Solutions For Every Occasion
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
            Whether it is a family wedding, a holiday road trip, or an airport pickup from Newtown, Jaiswal Travels has a dependable option ready.
          </p>
        </motion.div>

        {/* Asymmetric 5-Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Compass
            const isFeaturedRow = index < 2
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#031638] transition-all duration-300 hover:border-[#FFC928]/50 hover:shadow-2xl hover:shadow-black/30 ${
                  isFeaturedRow ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                {/* Image */}
                <div
                  className={`relative w-full overflow-hidden ${
                    isFeaturedRow ? 'aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    width="800"
                    height="560"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#031638] via-[#031638]/25 to-transparent" />

                  {/* Letter Code + Icon */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFC928] text-[#031638] shadow-lg">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-lg bg-[#031638]/80 px-2.5 py-1 font-display text-xs font-bold text-white backdrop-blur-sm">
                      {service.code}
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-extrabold text-white transition-colors group-hover:text-[#FFC928]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/75">
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onEnquireService(SERVICE_TO_JOURNEY[service.id] || 'Local')}
                    className="mt-5 inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-bold text-[#FFC928] transition-colors hover:text-white"
                  >
                    <span>Book for {service.title.split('&')[0].trim()}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
