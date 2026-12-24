import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, Users } from 'lucide-react'
import { VEHICLES } from '../data/business'

const FILTER_TABS = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'sedan', label: '5 Seater Sedans' },
  { id: 'suv', label: '7 Seater SUV & MPV' },
  { id: 'group', label: '17 Seater Group' },
]

function matchesFilter(vehicle, filterId) {
  if (filterId === 'all') return true
  if (filterId === 'sedan') return vehicle.seatCount === 5
  if (filterId === 'suv') return vehicle.seatCount === 7
  if (filterId === 'group') return vehicle.seatCount === 17
  return true
}

function VehicleCard({ vehicle, index, onBook, isFiltered }) {
  const revealProps = isFiltered
    ? {
        initial: { opacity: 0, scale: 0.96, y: 12 },
        animate: { opacity: 1, scale: 1, y: 0 },
      }
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.08 },
      }

  return (
    <motion.article
      layout
      {...revealProps}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#06245B]/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#06245B]/12"
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F6FA]">
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          loading="lazy"
          width="800"
          height="600"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031638]/55 via-transparent to-transparent" />

        {/* Category Pill */}
        <span className="absolute top-3.5 left-3.5 rounded-full bg-[#031638]/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
          {vehicle.category}
        </span>

        {/* Animated Price Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-3.5 bottom-3.5 rounded-2xl bg-[#FFC928] px-3.5 py-2 text-right shadow-lg shadow-[#031638]/30"
        >
          <p className="font-display text-lg font-extrabold leading-none text-[#031638] sm:text-xl">
            {vehicle.rateLabel}
          </p>
        </motion.div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-extrabold tracking-tight text-[#06245B]">
            {vehicle.name}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F4F6FA] px-3 py-1 text-xs font-bold text-[#1458B8]">
            <Users className="h-3.5 w-3.5" />
            {vehicle.seats}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#06245B]/75">
          {vehicle.description}
        </p>

        {/* Compact Highlights */}
        <ul className="mt-4 flex flex-wrap gap-x-3.5 gap-y-1.5 border-t border-[#06245B]/8 pt-4">
          {vehicle.highlights.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5 text-xs font-medium text-[#06245B]/80">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#1458B8]" />
              {item}
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <div className="mt-auto pt-5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onBook(vehicle.id)}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#06245B] px-5 py-3.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#E5252A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1458B8]"
          >
            <span>Book This Vehicle</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}

export function VehicleFleet({ onSelectVehicle }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [hasInteracted, setHasInteracted] = useState(false)
  const visibleVehicles = VEHICLES.filter((v) => matchesFilter(v, activeFilter))

  const handleFilterClick = (id) => {
    setHasInteracted(true)
    setActiveFilter(id)
  }

  return (
    <section id="vehicles" className="relative bg-[#F4F6FA] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#E5252A]">
              <span className="h-[2px] w-7 rounded-full bg-[#E5252A]" />
              Our Fleet
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#06245B] sm:text-4xl lg:text-[2.75rem]">
              Choose Your Perfect Ride
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#06245B]/75 sm:text-lg">
              From comfortable family rides to spacious group travel, we have the right vehicle for every journey.
            </p>
          </motion.div>

          {/* Interactive Filter Tabs */}
          <div
            className="flex w-full flex-wrap gap-2 lg:w-auto lg:justify-end"
            role="tablist"
            aria-label="Filter vehicles by seating capacity"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterClick(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'bg-white text-[#06245B]/80 border border-[#06245B]/10 hover:text-[#06245B] hover:border-[#06245B]/30'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="fleet-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#06245B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Vehicle Cards Grid — balanced layout for 5 vehicles */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleVehicles.map((vehicle, index) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                index={index}
                onBook={onSelectVehicle}
                isFiltered={hasInteracted}
              />
            ))}
          </AnimatePresence>

          {/* Clean Callout Card when showing All 5 Vehicles to balance the 3-col desktop grid */}
          {activeFilter === 'all' && (
            <motion.div
              layout
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#06245B] via-[#06245B] to-[#031638] p-7 text-white shadow-xl shadow-[#06245B]/20 sm:p-8"
            >
              <div>
                <span className="inline-flex items-center rounded-full bg-[#FFC928]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFC928]">
                  Need Help Choosing?
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-[1.7rem]">
                  Not sure which vehicle fits your trip?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Tell us your passenger count, route and journey date. Our team will help you pick the most comfortable option and confirm your booking.
                </p>

                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-center justify-between text-white/85">
                    <span>5 Seater Sedans</span>
                    <span className="font-bold text-[#FFC928]">₹18 – ₹20 / Km</span>
                  </div>
                  <div className="flex items-center justify-between text-white/85">
                    <span>7 Seater SUV &amp; MPV</span>
                    <span className="font-bold text-[#FFC928]">₹25 – ₹27 / Km</span>
                  </div>
                  <div className="flex items-center justify-between text-white/85">
                    <span>17 Seater Group Van</span>
                    <span className="font-bold text-[#FFC928]">₹50 / Km</span>
                  </div>
                </div>
              </div>

              <motion.a
                href="#booking"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FFC928] px-5 py-3.5 text-sm font-extrabold text-[#031638] transition-colors hover:bg-[#ffda5e]"
              >
                <span>Plan Your Trip</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
