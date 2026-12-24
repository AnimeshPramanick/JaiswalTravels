import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react'
import { BUSINESS, NAV_LINKS, buildWhatsAppUrl } from '../data/business'
import { BrandLogo } from './BrandLogo'

export function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#031638]/95 py-3 shadow-xl shadow-[#031638]/25 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#031638]/90 via-[#031638]/55 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC928] rounded-lg"
            aria-label="Jaiswal Travels Home"
          >
            <BrandLogo variant="light" compact={scrolled} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative rounded-lg px-3.5 py-2 text-sm font-medium text-white/90 transition-colors hover:text-[#FFC928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC928]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:+91${BUSINESS.primaryPhone}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#FFC928]/60 hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-[#FFC928]" />
              <span>{BUSINESS.primaryPhone}</span>
            </a>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBookClick}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E5252A] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#E5252A]/30 transition-colors hover:bg-[#c91e23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC928]"
            >
              <span>Book Now</span>
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onBookClick}
              className="rounded-full bg-[#E5252A] px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-[#E5252A]/30 active:scale-95 transition-transform"
            >
              Book Now
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#031638]/70 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-3 top-20 z-50 overflow-hidden rounded-3xl border border-white/15 bg-[#06245B] p-5 shadow-2xl shadow-[#031638]/60 lg:hidden"
              aria-label="Mobile navigation"
            >
              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index }}
                    className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 active:bg-white/15"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FFC928]" />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-4 border-t border-white/10 pt-4 space-y-2.5">
                <a
                  href={`tel:+91${BUSINESS.primaryPhone}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 py-3 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4 text-[#FFC928]" />
                  <span>Call {BUSINESS.primaryPhone}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Jaiswal Travels, I would like to inquire about booking a vehicle.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFC928] py-3 text-sm font-bold text-[#031638]"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
