import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Armchair,
  BadgeIndianRupee,
  CarFront,
  MapPinned,
  MessageCircle,
  Users,
} from 'lucide-react'
import { WHY_CHOOSE_ITEMS } from '../data/business'

const ICON_MAP = {
  CarFront,
  BadgeIndianRupee,
  Armchair,
  Users,
  MapPinned,
  MessageCircle,
}

// Animated counter ONLY for verified factual fleet numbers
function VerifiedCounter({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setDisplay(value)
      return
    }

    const duration = 900
    const startTime = performance.now()
    let rafId

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isInView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

const VERIFIED_METRICS = [
  { label: 'Vehicle Options in Fleet', value: 5, prefix: '', suffix: '' },
  { label: 'Starting Fare Per Km', value: 18, prefix: '₹', suffix: ' / Km' },
  { label: 'Largest Vehicle Seating', value: 17, prefix: '', suffix: ' Seats' },
]

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Intro & Verified Fleet Counters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#E5252A]">
              <span className="h-[2px] w-7 rounded-full bg-[#E5252A]" />
              Why Choose Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#06245B] sm:text-4xl lg:text-[2.65rem]">
              Why Choose Jaiswal Travels?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#06245B]/75">
              Straightforward pricing, comfortable vehicles suited for every group size, and simple booking over Phone or WhatsApp for Newtown, Kolkata and beyond.
            </p>

            {/* Verified Numerical Metrics ONLY */}
            <div className="mt-8 grid grid-cols-3 gap-3 rounded-3xl bg-[#06245B] p-5 text-white shadow-xl shadow-[#06245B]/15 sm:gap-4 sm:p-6">
              {VERIFIED_METRICS.map((metric) => (
                <div key={metric.label} className="text-center sm:text-left">
                  <p className="font-display text-2xl font-extrabold text-[#FFC928] sm:text-3xl">
                    <VerifiedCounter
                      value={metric.value}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  </p>
                  <p className="mt-1 text-[11px] font-medium leading-snug text-white/75 sm:text-xs">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 6 Feature Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 sm:gap-5">
            {WHY_CHOOSE_ITEMS.map((item, index) => {
              const Icon = ICON_MAP[item.icon] || CarFront
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="group rounded-3xl border border-[#06245B]/10 bg-[#F4F6FA] p-6 transition-all duration-300 hover:border-[#1458B8]/40 hover:bg-white hover:shadow-xl hover:shadow-[#06245B]/8"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#06245B] text-[#FFC928] shadow-md shadow-[#06245B]/20 transition-colors duration-300 group-hover:bg-[#E5252A] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-[#06245B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#06245B]/75">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
