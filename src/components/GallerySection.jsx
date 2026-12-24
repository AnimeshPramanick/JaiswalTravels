import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Expand, X } from 'lucide-react'
import { GALLERY_ITEMS } from '../data/business'

export function GallerySection() {
  const [activePhoto, setActivePhoto] = useState(null)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePhoto(null)
    }
    if (activePhoto) {
      window.addEventListener('keydown', onKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [activePhoto])

  return (
    <section id="gallery" className="relative bg-[#F4F6FA] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#E5252A]">
              <span className="h-[2px] w-7 rounded-full bg-[#E5252A]" />
              Travel Gallery
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#06245B] sm:text-4xl lg:text-[2.75rem]">
              On The Road With Jaiswal Travels
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#06245B]/75 sm:text-base">
            Cars, SUVs, group transport and scenic routes across Newtown, Kolkata and outstation destinations.
          </p>
        </motion.div>

        {/* Asymmetric Modern Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[210px] lg:auto-rows-[230px]">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActivePhoto(item)}
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative cursor-pointer overflow-hidden rounded-3xl bg-[#031638] text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1458B8] ${item.span} ${item.aspect}`}
              aria-label={`View larger photo: ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                width="900"
                height="600"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031638]/85 via-[#031638]/15 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

              <span
                className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100"
                aria-hidden="true"
              >
                <Expand className="h-4 w-4" />
              </span>

              <div className="absolute inset-x-4 bottom-4">
                <p className="font-display text-base font-extrabold text-white sm:text-lg">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#FFC928]">{item.subtitle}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#031638]/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#06245B] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#031638]/80 text-white backdrop-blur-md transition-colors hover:bg-[#E5252A]"
                aria-label="Close image preview"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                className="max-h-[75vh] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-white">
                <div>
                  <h3 className="font-display text-lg font-extrabold">{activePhoto.title}</h3>
                  <p className="text-sm text-[#FFC928]">{activePhoto.subtitle}</p>
                </div>
                <span className="text-xs text-white/60">Press Esc to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
