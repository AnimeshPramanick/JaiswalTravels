import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BUSINESS, buildWhatsAppUrl } from '../data/business'

export function ContactSection({ onBookClick }) {
  const generalWhatsApp = buildWhatsAppUrl(
    'Hello Jaiswal Travels, I would like to plan a journey and know vehicle availability.'
  )

  return (
    <section id="contact" className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#E5252A]">
            <span className="h-[2px] w-7 rounded-full bg-[#E5252A]" />
            Contact &amp; Booking
            <span className="h-[2px] w-7 rounded-full bg-[#E5252A]" />
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#06245B] sm:text-4xl lg:text-[2.75rem]">
            Let&apos;s Plan Your Next Journey
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#06245B]/75">
            Call us or message us on WhatsApp with your route, date and preferred vehicle. Our team will contact you to confirm your booking.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Primary Phone + WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-3xl border border-[#06245B]/10 bg-[#F4F6FA] p-6 transition-shadow hover:shadow-xl hover:shadow-[#06245B]/8"
          >
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5252A] text-white shadow-md shadow-[#E5252A]/25">
                <Phone className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#06245B]/60">
                Primary Call &amp; WhatsApp
              </p>
              <a
                href={`tel:+91${BUSINESS.primaryPhone}`}
                className="mt-1 block font-display text-2xl font-extrabold text-[#06245B] transition-colors hover:text-[#1458B8]"
              >
                {BUSINESS.primaryPhone}
              </a>
            </div>
            <div className="mt-5 flex gap-2.5">
              <a
                href={`tel:+91${BUSINESS.primaryPhone}`}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#06245B] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1458B8]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FFC928] px-3 py-2.5 text-xs font-extrabold text-[#031638] transition-colors hover:bg-[#ffd65c]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Secondary Phone */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col justify-between rounded-3xl border border-[#06245B]/10 bg-[#F4F6FA] p-6 transition-shadow hover:shadow-xl hover:shadow-[#06245B]/8"
          >
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1458B8] text-white shadow-md shadow-[#1458B8]/25">
                <Phone className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#06245B]/60">
                Alternate Contact Number
              </p>
              <a
                href={`tel:+91${BUSINESS.secondaryPhone}`}
                className="mt-1 block font-display text-2xl font-extrabold text-[#06245B] transition-colors hover:text-[#1458B8]"
              >
                {BUSINESS.secondaryPhone}
              </a>
            </div>
            <div className="mt-5">
              <a
                href={`tel:+91${BUSINESS.secondaryPhone}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#06245B] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1458B8]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call {BUSINESS.secondaryPhone}
              </a>
            </div>
          </motion.div>

          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex flex-col justify-between rounded-3xl border border-[#06245B]/10 bg-[#F4F6FA] p-6 transition-shadow hover:shadow-xl hover:shadow-[#06245B]/8"
          >
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFC928] text-[#031638] shadow-md shadow-[#FFC928]/30">
                <MapPin className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#06245B]/60">
                Location
              </p>
              <p className="mt-1 font-display text-xl font-extrabold text-[#06245B]">
                {BUSINESS.name}
              </p>
              <p className="mt-1 text-sm font-medium text-[#06245B]/75">
                {BUSINESS.location}.
              </p>
            </div>
            <div className="mt-5">
              <a
                href={BUSINESS.mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#06245B]/15 bg-white px-4 py-2.5 text-xs font-bold text-[#06245B] transition-colors hover:border-[#1458B8] hover:text-[#1458B8]"
              >
                <span>Open Newtown Map</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Map + Prominent CTA Split Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-8 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#06245B]/10 bg-[#06245B] shadow-2xl shadow-[#06245B]/15 lg:grid-cols-12"
        >
          {/* Interactive Map Embed with Styled Fallback Backdrop */}
          <div className="relative min-h-[290px] overflow-hidden bg-[#031638] lg:col-span-7 lg:min-h-[360px]">
            <div className="navy-grid-pattern absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFC928] text-[#031638] shadow-lg">
                <MapPin className="h-6 w-6" />
              </span>
              <p className="mt-3 font-display text-lg font-extrabold">Newtown, Kolkata</p>
              <p className="mt-1 text-xs text-white/70">West Bengal, India</p>
              <a
                href={BUSINESS.mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-[#FFC928] hover:text-[#031638]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <iframe
              title="Map showing Newtown, Kolkata, West Bengal"
              src={BUSINESS.mapEmbedUrl}
              loading="lazy"
              className="relative z-10 h-full w-full border-0"
            />
          </div>

          {/* CTA Panel */}
          <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:col-span-5">
            <span className="inline-flex w-fit items-center rounded-full bg-[#FFC928]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFC928]">
              {BUSINESS.servingText}
            </span>
            <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              Ready to book your ride with {BUSINESS.shortName}?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Share your journey date, pickup location and vehicle preference. We will get back to you promptly to confirm the details.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBookClick}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#E5252A] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#E5252A]/30 transition-colors hover:bg-[#cc1e23]"
              >
                <span>Book Your Ride Now</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#FFC928] hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4 text-[#FFC928]" />
                <span>Chat on WhatsApp ({BUSINESS.primaryPhone})</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
