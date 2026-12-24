import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Car, MapPin, ShieldCheck, Users } from 'lucide-react'
import { BUSINESS, VEHICLES } from '../data/business'

const HERO_TOP_CARDS = [
  {
    id: 'force-traveller',
    name: 'Force Traveller',
    seats: '17 Seater',
    rate: '₹50 / Km',
    badge: '17',
    badgeClass: 'bg-[#FFC928] text-[#031638]',
    delay: 0.42,
  },
  {
    id: 'innova-crysta',
    name: 'Innova Crysta',
    seats: '7 Seater',
    rate: '₹25 / Km',
    badge: '7',
    badgeClass: 'bg-[#1458B8] text-white',
    delay: 0.54,
  },
]

const HERO_BOTTOM_CARDS = [
  {
    id: 'scorpio-n',
    name: 'Scorpio-N',
    seats: '7 Seater',
    rate: '₹27 / Km',
    badge: '7',
    badgeClass: 'bg-[#E5252A] text-white',
    delay: 0.66,
  },
  {
    id: 'swift-dzire',
    name: 'Swift Dzire',
    seats: '5 Seater',
    rate: '₹18 / Km',
    badge: '5',
    badgeClass: 'bg-[#FFC928] text-[#031638]',
    delay: 0.78,
  },
]

const headlineVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

export function HeroSection({ onBookClick, onSelectVehicle }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Compositor-only parallax and automotive scale transition on scroll
  const showcaseY = useTransform(scrollYProgress, [0, 1], [0, -28])
  const showcaseScale = useTransform(scrollYProgress, [0, 1], [1, 1.04])
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, -16])

  const heroQuickVehicles = VEHICLES.filter((v) => v.featuredInHero)

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#06245B] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:min-h-[96svh]"
    >
      {/* Clean Solid Brand Colour Backdrop with crisp geometric panel */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[44%] bg-[#031638] lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-2 bg-[#E5252A]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-0 z-0 h-1.5 w-full bg-[#FFC928]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <motion.div
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 xl:col-span-6"
        >
          {/* Location Indicator Pill */}
          <motion.div variants={itemVariants} className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FFC928]/35 bg-[#06245B]/75 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#FFC928]" />
            </span>
            <MapPin className="h-3.5 w-3.5 text-[#FFC928]" />
            <span className="text-xs font-semibold tracking-wide text-white/95 sm:text-[13px]">
              {BUSINESS.servingText}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.65rem] xl:text-[4rem]"
          >
            Your Journey,{' '}
            <span className="relative inline-block text-[#FFC928]">
              Our Responsibility.
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 320 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C90 2.5 220 2 318 7.5"
                  stroke="#E5252A"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            Comfortable rides. Reliable service. Affordable fares. Your journey starts with{' '}
            <strong className="font-semibold text-white">Jaiswal Travels</strong>.
          </motion.p>

          {/* Compact Trust Strip — purely factual */}
          <motion.div
            variants={itemVariants}
            className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/80 sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5">
              <Car className="h-4 w-4 text-[#FFC928]" />
              5 Vehicle Options
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-[#FFC928]" />
              5 to 17 Seater Fleet
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#FFC928]" />
              Starting at ₹18 / Km
            </span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBookClick}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E5252A] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#E5252A]/35 transition-colors hover:bg-[#cf1f24] sm:w-auto sm:text-base"
            >
              <span>Book Your Ride</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            <motion.a
              href="#vehicles"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-[#FFC928] hover:bg-white/15 sm:w-auto sm:text-base"
            >
              <span>Explore Our Vehicles</span>
            </motion.a>
          </motion.div>

          {/* Mobile Vehicle Showcase Card */}
          <motion.div
            variants={itemVariants}
            className="mt-7 lg:hidden"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#06245B]/70 shadow-2xl">
              <div className="relative">
                <img
                  src="/images/innova-crysta.jpg"
                  alt="Pearl white Toyota Innova Crysta ready for travel"
                  width="800"
                  height="600"
                  className="aspect-[16/10] w-full object-cover"
                />
                <span className="absolute top-3 right-3 rounded-full bg-[#FFC928] px-3 py-1 font-display text-xs font-extrabold text-[#031638] shadow-md">
                  ₹25 / Km
                </span>
              </div>
              <div className="flex items-center justify-between bg-gradient-to-t from-[#031638] via-[#031638]/95 to-[#031638]/85 px-4 py-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFC928]">
                    Featured Ride
                  </p>
                  <p className="font-display text-sm font-bold text-white">Innova Crysta • 7 Seater</p>
                </div>
              </div>
            </div>

            {/* Compact horizontal strip of floating vehicle cards on mobile */}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {heroQuickVehicles.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onSelectVehicle(v.id)}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-white/15 bg-[#06245B]/80 px-3 py-2.5 text-left backdrop-blur-sm transition-colors active:bg-white/15"
                >
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-bold text-white">
                      {v.displayName}
                    </p>
                    <p className="text-[11px] text-white/70">{v.seats}</p>
                  </div>
                  <span className="ml-1 shrink-0 text-[11px] font-extrabold text-[#FFC928]">
                    ₹{v.rate}/Km
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Interactive Scroll-Linked Vehicle Showcase (Desktop) */}
        <div className="relative hidden flex-col justify-center gap-3.5 lg:col-span-6 lg:flex">
          {/* Top Floating Vehicle Cards Row */}
          <motion.div
            style={{ y: cardsY }}
            className="grid grid-cols-2 gap-3 px-2 will-change-transform"
          >
            {HERO_TOP_CARDS.map((card) => (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: card.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectVehicle(card.id)}
                className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/20 bg-[#031638]/88 px-4 py-3 text-left shadow-xl shadow-[#031638]/45 backdrop-blur-md transition-colors hover:border-[#FFC928]/70"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${card.badgeClass}`}
                  aria-hidden="true"
                >
                  {card.badge}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold leading-tight text-white">
                    {card.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/75">
                    {card.seats} • <span className="font-bold text-[#FFC928]">{card.rate}</span>
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Scroll-moving central vehicle visual — completely unobstructed */}
          <motion.div
            style={{ y: showcaseY, scale: showcaseScale }}
            initial={{ opacity: 0, x: 36, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
            className="relative w-full will-change-transform"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-[#06245B]/55 p-2 shadow-2xl shadow-[#031638]/70 backdrop-blur-sm">
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <img
                  src="/images/innova-crysta.jpg"
                  alt="Jaiswal Travels pearl white Toyota Innova Crysta"
                  fetchPriority="high"
                  width="800"
                  height="600"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031638]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full bg-[#E5252A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Comfort Fleet
                    </span>
                    <p className="mt-1 font-display text-lg font-extrabold text-white">
                      Ready For Every Route
                    </p>
                  </div>
                  <span className="shrink-0 rounded-xl bg-[#FFC928] px-3.5 py-1.5 font-display text-sm font-extrabold text-[#031638] shadow-lg">
                    From ₹18 / Km
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Floating Vehicle Cards Row */}
          <motion.div
            style={{ y: cardsY }}
            className="grid grid-cols-2 gap-3 px-2 will-change-transform"
          >
            {HERO_BOTTOM_CARDS.map((card) => (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: card.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectVehicle(card.id)}
                className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/20 bg-[#031638]/88 px-4 py-3 text-left shadow-xl shadow-[#031638]/45 backdrop-blur-md transition-colors hover:border-[#FFC928]/70"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${card.badgeClass}`}
                  aria-hidden="true"
                >
                  {card.badge}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold leading-tight text-white">
                    {card.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/75">
                    {card.seats} • <span className="font-bold text-[#FFC928]">{card.rate}</span>
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#vehicles"
        aria-label="Scroll to Our Vehicles"
        className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 transition-colors hover:text-[#FFC928] sm:flex"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">Explore Fleet</span>
        <span className="relative h-9 w-[2px] overflow-hidden rounded-full bg-white/20">
          <span className="animate-scroll-line absolute inset-x-0 top-0 h-4 rounded-full bg-[#FFC928]" />
        </span>
      </a>
    </section>
  )
}
