import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'
import { BUSINESS, buildWhatsAppUrl } from '../data/business'

export function FloatingActions() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Jaiswal Travels, I would like to book a ride. Please share details.'
  )

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Call Now Button */}
      <motion.a
        href={`tel:+91${BUSINESS.primaryPhone}`}
        aria-label={`Call Jaiswal Travels at ${BUSINESS.primaryPhone}`}
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        className="group flex items-center gap-2 rounded-full border border-white/25 bg-[#06245B] p-3 text-sm font-bold text-white shadow-xl shadow-[#031638]/40 transition-colors hover:bg-[#E5252A] sm:px-4 sm:py-3"
      >
        <Phone className="h-4 w-4 text-[#FFC928] transition-colors group-hover:text-white sm:h-5 sm:w-5" />
        <span className="hidden sm:inline">Call Now</span>
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Book on WhatsApp with Jaiswal Travels (${BUSINESS.primaryPhone})`}
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.02, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        className="flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-2.5 text-xs font-extrabold text-[#031638] shadow-xl shadow-[#031638]/35 transition-colors hover:bg-[#1ebe5a] sm:px-4 sm:py-3 sm:text-sm"
      >
        <MessageCircle className="h-4 w-4 fill-[#031638]/15 sm:h-5 sm:w-5" />
        <span>WhatsApp</span>
      </motion.a>
    </div>
  )
}
