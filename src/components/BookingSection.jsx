import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertCircle,
  Calendar,
  Car,
  CheckCircle2,
  ExternalLink,
  Info,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
  Users,
  X,
} from 'lucide-react'
import { BUSINESS, JOURNEY_TYPES, VEHICLES, buildWhatsAppUrl } from '../data/business'
import { LocationPickerModal } from './LocationPickerModal'

export function BookingSection({ selectedVehicleId, selectedJourneyType }) {
  const todayStr = new Date().toISOString().split('T')[0]

  const [formData, setFormData] = useState({
    customerName: '',
    mobileNumber: '',
    pickupLocation: '',
    dropLocation: '',
    journeyDate: '',
    journeyType: 'Local',
    vehicleId: selectedVehicleId || 'innova-crysta',
    passengers: '4',
    additionalRequirements: '',
  })

  const [error, setError] = useState('')
  const [submittedUrl, setSubmittedUrl] = useState('')
  const [pickupCoords, setPickupCoords] = useState(null)
  const [dropCoords, setDropCoords] = useState(null)
  const [activeMapPicker, setActiveMapPicker] = useState(null) // 'pickup' | 'drop' | null

  useEffect(() => {
    if (selectedVehicleId) {
      setFormData((prev) => ({ ...prev, vehicleId: selectedVehicleId }))
    }
  }, [selectedVehicleId])

  useEffect(() => {
    if (selectedJourneyType) {
      setFormData((prev) => ({ ...prev, journeyType: selectedJourneyType }))
    }
  }, [selectedJourneyType])

  const selectedVehicle = VEHICLES.find((v) => v.id === formData.vehicleId) || VEHICLES[2]
  const passengerCount = Number(formData.passengers) || 0
  const exceedsCapacity = passengerCount > selectedVehicle.seatCount

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (name === 'pickupLocation') setPickupCoords(null)
    if (name === 'dropLocation') setDropCoords(null)
    if (error) setError('')
    if (submittedUrl) setSubmittedUrl('')
  }

  const handleMapConfirm = ({ address, coords }) => {
    if (activeMapPicker === 'pickup') {
      setFormData((prev) => ({ ...prev, pickupLocation: address }))
      setPickupCoords(coords)
    } else if (activeMapPicker === 'drop') {
      setFormData((prev) => ({ ...prev, dropLocation: address }))
      setDropCoords(coords)
    }
    setActiveMapPicker(null)
    if (error) setError('')
    if (submittedUrl) setSubmittedUrl('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const cleanedPhone = formData.mobileNumber.replace(/\D/g, '')
    if (!formData.customerName.trim()) {
      setError('Please enter your name.')
      return
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    if (!formData.pickupLocation.trim() || !formData.dropLocation.trim()) {
      setError('Please enter both pickup and drop locations.')
      return
    }
    if (!formData.journeyDate) {
      setError('Please select your journey date.')
      return
    }

    const formattedDate = new Date(`${formData.journeyDate}T00:00:00`).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

    const pickupLine = pickupCoords
      ? `*Pickup Location:* ${formData.pickupLocation.trim()}\n  Map Pin: https://maps.google.com/?q=${pickupCoords.lat.toFixed(5)},${pickupCoords.lng.toFixed(5)}`
      : `*Pickup Location:* ${formData.pickupLocation.trim()}`

    const dropLine = dropCoords
      ? `*Drop Location:* ${formData.dropLocation.trim()}\n  Map Pin: https://maps.google.com/?q=${dropCoords.lat.toFixed(5)},${dropCoords.lng.toFixed(5)}`
      : `*Drop Location:* ${formData.dropLocation.trim()}`

    const messageLines = [
      `*New Vehicle Booking Inquiry — ${BUSINESS.name}*`,
      ``,
      `*Customer Name:* ${formData.customerName.trim()}`,
      `*Mobile Number:* ${formData.mobileNumber.trim()}`,
      pickupLine,
      dropLine,
      `*Journey Date:* ${formattedDate}`,
      `*Journey Type:* ${formData.journeyType}`,
      `*Selected Vehicle:* ${selectedVehicle.name} (${selectedVehicle.seats} • ${selectedVehicle.rateLabel})`,
      `*Number of Passengers:* ${formData.passengers || 'Not specified'}`,
      `*Additional Requirements:* ${formData.additionalRequirements.trim() || 'None'}`,
      ``,
      `Please share availability and confirm details. Thank you!`,
    ]

    const whatsappUrl = buildWhatsAppUrl(messageLines.join('\n'))
    setSubmittedUrl(whatsappUrl)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-white py-16 sm:py-24"
    >
      {/* Subtle decorative edge accent */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#F4F6FA]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#FFC928]/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Summary Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#E5252A]">
                <span className="h-[2px] w-7 rounded-full bg-[#E5252A]" />
                Quick Booking Inquiry
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#06245B] sm:text-4xl lg:text-[2.6rem]">
                Where Would You Like To Go?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#06245B]/75">
                Fill in your travel details below and send your booking request directly to our team on WhatsApp for quick coordination.
              </p>

              {/* Selected Vehicle Live Preview Card */}
              <div className="mt-7 overflow-hidden rounded-3xl border border-[#06245B]/10 bg-[#06245B] text-white shadow-xl shadow-[#06245B]/15">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={selectedVehicle.image}
                    alt={selectedVehicle.imageAlt}
                    loading="lazy"
                    width="800"
                    height="450"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#031638] via-[#031638]/20 to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full bg-[#FFC928] px-3 py-1 font-display text-xs font-extrabold text-[#031638]">
                    Selected: {selectedVehicle.rateLabel}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-extrabold text-white">
                      {selectedVehicle.name}
                    </h3>
                    <span className="text-xs font-semibold text-[#FFC928]">
                      {selectedVehicle.seats}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-white/75">{selectedVehicle.description}</p>
                </div>
              </div>
            </div>

            {/* Direct Phone Fallback Strip */}
            <div className="mt-6 rounded-2xl border border-[#06245B]/10 bg-[#F4F6FA] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#06245B]/60">
                Prefer to speak directly?
              </p>
              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={`tel:+91${BUSINESS.primaryPhone}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#06245B] border border-[#06245B]/10 transition-colors hover:border-[#1458B8] hover:text-[#1458B8]"
                >
                  <Phone className="h-4 w-4 text-[#E5252A]" />
                  {BUSINESS.primaryPhone}
                </a>
                <a
                  href={`tel:+91${BUSINESS.secondaryPhone}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#06245B] border border-[#06245B]/10 transition-colors hover:border-[#1458B8] hover:text-[#1458B8]"
                >
                  <Phone className="h-4 w-4 text-[#1458B8]" />
                  {BUSINESS.secondaryPhone}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#06245B]/10 bg-[#F4F6FA] p-5 shadow-lg shadow-[#06245B]/5 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="customerName"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#06245B]"
                  >
                    <User className="h-3.5 w-3.5 text-[#1458B8]" />
                    Customer Name *
                  </label>
                  <input
                    id="customerName"
                    name="customerName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={formData.customerName}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#06245B]/15 bg-white px-4 py-3 text-sm font-medium text-[#06245B] placeholder:text-[#06245B]/40 transition-colors focus:border-[#1458B8] focus:outline-none focus:ring-2 focus:ring-[#1458B8]/20"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#06245B]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#1458B8]" />
                    Mobile Number *
                  </label>
                  <input
                    id="mobileNumber"
                    name="mobileNumber"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    placeholder="e.g. 9876543210"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#06245B]/15 bg-white px-4 py-3 text-sm font-medium text-[#06245B] placeholder:text-[#06245B]/40 transition-colors focus:border-[#1458B8] focus:outline-none focus:ring-2 focus:ring-[#1458B8]/20"
                  />
                </div>

                {/* Pickup Location with Uber-Style Map Pin Picker */}
                <div className="sm:col-span-2">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label
                      htmlFor="pickupLocation"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#06245B]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#E5252A]" />
                      Pickup Location *
                    </label>
                    <button
                      type="button"
                      onClick={() => setActiveMapPicker('pickup')}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#E5252A]/10 px-2.5 py-1 text-[11px] font-bold text-[#E5252A] transition-colors hover:bg-[#E5252A] hover:text-white"
                    >
                      <MapIcon className="h-3 w-3" />
                      <span>{pickupCoords ? 'Edit Pin' : 'Pin on Map'}</span>
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      id="pickupLocation"
                      name="pickupLocation"
                      type="text"
                      required
                      placeholder="Type address or tap Pin on Map"
                      value={formData.pickupLocation}
                      onChange={handleChange}
                      className="w-full min-w-0 flex-1 rounded-xl border border-[#06245B]/15 bg-white px-4 py-3 text-sm font-medium text-[#06245B] placeholder:text-[#06245B]/40 transition-colors focus:border-[#1458B8] focus:outline-none focus:ring-2 focus:ring-[#1458B8]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveMapPicker('pickup')}
                      aria-label="Choose pickup location on map"
                      title="Pin pickup on map"
                      className="flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E5252A]/25 bg-white text-[#E5252A] transition-colors hover:bg-[#E5252A] hover:text-white"
                    >
                      <MapPin className="h-5 w-5" />
                    </button>
                  </div>
                  {pickupCoords && (
                    <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] font-semibold text-[#06245B]/75">
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Pickup pinned on map ({pickupCoords.lat.toFixed(4)}, {pickupCoords.lng.toFixed(4)})
                      </span>
                      <button
                        type="button"
                        onClick={() => setPickupCoords(null)}
                        className="inline-flex cursor-pointer items-center gap-0.5 text-[#06245B]/50 hover:text-[#E5252A]"
                      >
                        <X className="h-3 w-3" />
                        Clear pin
                      </button>
                    </div>
                  )}
                </div>

                {/* Drop Location with Uber-Style Map Pin Picker */}
                <div className="sm:col-span-2">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label
                      htmlFor="dropLocation"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#06245B]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#1458B8]" />
                      Drop Location *
                    </label>
                    <button
                      type="button"
                      onClick={() => setActiveMapPicker('drop')}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1458B8]/10 px-2.5 py-1 text-[11px] font-bold text-[#1458B8] transition-colors hover:bg-[#1458B8] hover:text-white"
                    >
                      <MapIcon className="h-3 w-3" />
                      <span>{dropCoords ? 'Edit Pin' : 'Pin on Map'}</span>
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      id="dropLocation"
                      name="dropLocation"
                      type="text"
                      required
                      placeholder="Type destination or tap Pin on Map"
                      value={formData.dropLocation}
                      onChange={handleChange}
                      className="w-full min-w-0 flex-1 rounded-xl border border-[#06245B]/15 bg-white px-4 py-3 text-sm font-medium text-[#06245B] placeholder:text-[#06245B]/40 transition-colors focus:border-[#1458B8] focus:outline-none focus:ring-2 focus:ring-[#1458B8]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveMapPicker('drop')}
                      aria-label="Choose drop location on map"
                      title="Pin drop on map"
                      className="flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#1458B8]/25 bg-white text-[#1458B8] transition-colors hover:bg-[#1458B8] hover:text-white"
                    >
                      <MapPin className="h-5 w-5" />
                    </button>
                  </div>
                  {dropCoords && (
                    <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] font-semibold text-[#06245B]/75">
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Drop pinned on map ({dropCoords.lat.toFixed(4)}, {dropCoords.lng.toFixed(4)})
                      </span>
                      <button
                        type="button"
                        onClick={() => setDropCoords(null)}
                        className="inline-flex cursor-pointer items-center gap-0.5 text-[#06245B]/50 hover:text-[#E5252A]"
                      >
                        <X className="h-3 w-3" />
                        Clear pin
                      </button>
                    </div>
                  )}
                </div>

                {/* Journey Date */}
                <div>
                  <label
                    htmlFor="journeyDate"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#06245B]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#1458B8]" />
                    Journey Date *
                  </label>
                  <input
                    id="journeyDate"
                    name="journeyDate"
                    type="date"
                    min={todayStr}
                    required
                    value={formData.journeyDate}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#06245B]/15 bg-white px-4 py-3 text-sm font-medium text-[#06245B] transition-colors focus:border-[#1458B8] focus:outline-none focus:ring-2 focus:ring-[#1458B8]/20"
                  />
                </div>

                {/* Journey Type */}
                <div>
                  <label
                    htmlFor="journeyType"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#06245B]"
                  >
                    Journey Type
                  </label>
                  <select
                    id="journeyType"
                    name="journeyType"
                    value={formData.journeyType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#06245B]/15 bg-white px-4 py-3 text-sm font-medium text-[#06245B] transition-colors focus:border-[#1458B8] focus:outline-none focus:ring-2 focus:ring-[#1458B8]/20"
                  >
                    {JOURNEY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Select Vehicle */}
                <div>
                  <label
                    htmlFor="vehicleId"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#06245B]"
                  >
                    <Car className="h-3.5 w-3.5 text-[#1458B8]" />
                    Select Vehicle
                  </label>
                  <select
                    id="vehicleId"
                    name="vehicleId"
                    value={formData.vehicleId}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#06245B]/15 bg-white px-4 py-3 text-sm font-medium text-[#06245B] transition-colors focus:border-[#1458B8] focus:outline-none focus:ring-2 focus:ring-[#1458B8]/20"
                  >
                    {VEHICLES.map((vehicle) => (
                      <option key={vehicle.id} value={vehicle.id}>
                        {vehicle.name} — {vehicle.seats} ({vehicle.rateLabel})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Number of Passengers */}
                <div>
                  <label
                    htmlFor="passengers"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#06245B]"
                  >
                    <Users className="h-3.5 w-3.5 text-[#1458B8]" />
                    Number of Passengers
                  </label>
                  <input
                    id="passengers"
                    name="passengers"
                    type="number"
                    min="1"
                    max="50"
                    placeholder="e.g. 4"
                    value={formData.passengers}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#06245B]/15 bg-white px-4 py-3 text-sm font-medium text-[#06245B] placeholder:text-[#06245B]/40 transition-colors focus:border-[#1458B8] focus:outline-none focus:ring-2 focus:ring-[#1458B8]/20"
                  />
                </div>

                {/* Additional Requirements */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="additionalRequirements"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#06245B]"
                  >
                    Additional Requirements
                  </label>
                  <textarea
                    id="additionalRequirements"
                    name="additionalRequirements"
                    rows="3"
                    placeholder="Pickup time, return trip details, extra luggage, wedding decoration, etc."
                    value={formData.additionalRequirements}
                    onChange={handleChange}
                    className="w-full resize-none rounded-xl border border-[#06245B]/15 bg-white px-4 py-3 text-sm font-medium text-[#06245B] placeholder:text-[#06245B]/40 transition-colors focus:border-[#1458B8] focus:outline-none focus:ring-2 focus:ring-[#1458B8]/20"
                  />
                </div>
              </div>

              {/* Helpful capacity reminder */}
              <AnimatePresence>
                {exceedsCapacity && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 overflow-hidden"
                  >
                    <div className="flex items-start gap-2.5 rounded-xl border border-[#FFC928]/60 bg-[#FFC928]/15 px-4 py-3 text-xs font-medium text-[#06245B]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#06245B]" />
                      <p>
                        You entered {passengerCount} passengers, while {selectedVehicle.displayName} seats {selectedVehicle.seatCount}. You may select a larger vehicle such as the Force Traveller (17 Seater) or mention multiple vehicles in Additional Requirements.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Validation Error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    role="alert"
                    className="mt-4 flex items-center gap-2 rounded-xl border border-[#E5252A]/30 bg-[#E5252A]/10 px-4 py-3 text-sm font-semibold text-[#E5252A]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#E5252A] px-6 py-4 text-base font-extrabold text-white shadow-xl shadow-[#E5252A]/25 transition-colors hover:bg-[#cc1e23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06245B]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Send Booking Inquiry on WhatsApp</span>
                <Send className="h-4 w-4" />
              </motion.button>

              {/* Mandatory clear note (NO fake confirmation) */}
              <p className="mt-4 text-center text-xs font-medium text-[#06245B]/70 sm:text-[13px]">
                Our team will contact you to confirm your booking.
              </p>

              {/* Honest post-submit WhatsApp handoff helper */}
              <AnimatePresence>
                {submittedUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="mt-4 rounded-2xl border border-[#1458B8]/25 bg-white p-4 text-center"
                  >
                    <p className="text-sm font-semibold text-[#06245B]">
                      Your booking message is ready for WhatsApp ({BUSINESS.primaryPhone}).
                    </p>
                    <p className="mt-1 text-xs text-[#06245B]/70">
                      This does not confirm a reservation yet. Please send the message in WhatsApp — our team will contact you to confirm your booking.
                    </p>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#1458B8] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#06245B]"
                    >
                      <span>Open WhatsApp Again</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Uber-Style Interactive Map Pin Picker Modal */}
      <LocationPickerModal
        isOpen={Boolean(activeMapPicker)}
        mode={activeMapPicker || 'pickup'}
        initialCoords={activeMapPicker === 'drop' ? dropCoords : pickupCoords}
        otherCoords={activeMapPicker === 'drop' ? pickupCoords : dropCoords}
        onClose={() => setActiveMapPicker(null)}
        onConfirm={handleMapConfirm}
      />
    </section>
  )
}
