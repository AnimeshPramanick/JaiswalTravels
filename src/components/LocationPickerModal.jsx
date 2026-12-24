import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  Check,
  Loader2,
  LocateFixed,
  MapPin,
  Search,
  X,
} from 'lucide-react'

const DEFAULT_CENTER = { lat: 22.5818, lng: 88.4686 } // Newtown, Kolkata

async function reverseGeocode(lat, lng, signal) {
  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
  const res = await fetch(url, {
    signal,
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) throw new Error('Reverse geocode failed')
  const data = await res.json()
  return data.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`
}

async function searchPlaces(query, signal) {
  // Prioritize India / West Bengal / Kolkata area
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
    query
  )}&countrycodes=in&viewbox=88.15,22.80,88.68,22.35&limit=5&addressdetails=1`
  const res = await fetch(url, {
    signal,
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) throw new Error('Search failed')
  return res.json()
}

function formatShortAddress(displayName) {
  if (!displayName) return ''
  const parts = displayName.split(',').map((s) => s.trim())
  return parts.slice(0, 4).join(', ')
}

export function LocationPickerModal({
  isOpen,
  mode = 'pickup', // 'pickup' | 'drop'
  initialCoords,
  otherCoords,
  onClose,
  onConfirm,
}) {
  const mapContainerRef = useRef(null)
  const mapRef = useRef(null)
  const otherMarkerRef = useRef(null)
  const geocodeAbortRef = useRef(null)
  const searchAbortRef = useRef(null)

  const [isDragging, setIsDragging] = useState(false)
  const [coords, setCoords] = useState(initialCoords || DEFAULT_CENTER)
  const [address, setAddress] = useState('')
  const [isResolving, setIsResolving] = useState(false)
  const [geoError, setGeoError] = useState('')
  const [isLocating, setIsLocating] = useState(false)

  const [searchQuery, setSearchQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [isSearching, setIsSearching] = useState(false)

  const isPickup = mode === 'pickup'
  const accentColor = isPickup ? '#E5252A' : '#1458B8'
  const accentLabel = isPickup ? 'Pickup' : 'Drop'

  // Lock body scroll & close on Escape
  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  // Resolve address via Nominatim whenever center settles
  const resolveCenterAddress = (lat, lng) => {
    if (geocodeAbortRef.current) {
      geocodeAbortRef.current.abort()
    }
    const controller = new AbortController()
    geocodeAbortRef.current = controller
    setIsResolving(true)

    reverseGeocode(lat, lng, controller.signal)
      .then((fullName) => {
        setAddress(formatShortAddress(fullName))
        setIsResolving(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setAddress(`${lat.toFixed(5)}, ${lng.toFixed(5)}`)
        setIsResolving(false)
      })
  }

  // Initialize Leaflet map when modal opens
  useEffect(() => {
    if (!isOpen || !mapContainerRef.current) return

    const startCoords = initialCoords || DEFAULT_CENTER
    setCoords(startCoords)
    setGeoError('')
    setSearchQuery('')
    setSuggestions([])

    const map = L.map(mapContainerRef.current, {
      center: [startCoords.lat, startCoords.lng],
      zoom: initialCoords ? 16 : 13,
      zoomControl: false,
      attributionControl: true,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    }).addTo(map)

    L.control.zoom({ position: 'bottomright' }).addTo(map)

    map.on('movestart', () => {
      setIsDragging(true)
    })

    map.on('moveend', () => {
      setIsDragging(false)
      const center = map.getCenter()
      const next = { lat: center.lat, lng: center.lng }
      setCoords(next)
      resolveCenterAddress(next.lat, next.lng)
    })

    mapRef.current = map

    // Show the other pinned location as a reference marker if already picked
    if (otherCoords) {
      const otherColor = isPickup ? '#1458B8' : '#E5252A'
      const marker = L.circleMarker([otherCoords.lat, otherCoords.lng], {
        radius: 8,
        fillColor: otherColor,
        color: '#FFFFFF',
        weight: 3,
        opacity: 1,
        fillOpacity: 1,
      }).addTo(map)
      marker.bindTooltip(isPickup ? 'Drop pin' : 'Pickup pin', {
        direction: 'top',
        offset: [0, -8],
      })
      otherMarkerRef.current = marker
    }

    // Ensure proper tile sizing after modal animation mounts
    const sizeTimer = setTimeout(() => {
      map.invalidateSize()
    }, 180)

    resolveCenterAddress(startCoords.lat, startCoords.lng)

    return () => {
      clearTimeout(sizeTimer)
      if (geocodeAbortRef.current) geocodeAbortRef.current.abort()
      if (searchAbortRef.current) searchAbortRef.current.abort()
      map.remove()
      mapRef.current = null
      otherMarkerRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, mode])

  // Debounced place search
  useEffect(() => {
    if (!isOpen) return
    const trimmed = searchQuery.trim()
    if (trimmed.length < 3) {
      setSuggestions([])
      setIsSearching(false)
      return
    }

    const timer = setTimeout(() => {
      if (searchAbortRef.current) searchAbortRef.current.abort()
      const controller = new AbortController()
      searchAbortRef.current = controller
      setIsSearching(true)

      searchPlaces(trimmed, controller.signal)
        .then((results) => {
          setSuggestions(Array.isArray(results) ? results : [])
          setIsSearching(false)
        })
        .catch((err) => {
          if (err.name === 'AbortError') return
          setSuggestions([])
          setIsSearching(false)
        })
    }, 350)

    return () => clearTimeout(timer)
  }, [searchQuery, isOpen])

  const handleSelectSuggestion = (item) => {
    const lat = parseFloat(item.lat)
    const lng = parseFloat(item.lon)
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || !mapRef.current) return

    setSuggestions([])
    setSearchQuery(formatShortAddress(item.display_name))
    setGeoError('')
    mapRef.current.flyTo([lat, lng], 16, { duration: 0.7 })
  }

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Location access is not supported on this browser.')
      return
    }
    setIsLocating(true)
    setGeoError('')

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = { lat: pos.coords.latitude, lng: pos.coords.longitude }
        setIsLocating(false)
        if (mapRef.current) {
          mapRef.current.flyTo([next.lat, next.lng], 16, { duration: 0.7 })
        }
      },
      () => {
        setIsLocating(false)
        setGeoError('Unable to fetch your location. Drag the map or search above to pin manually.')
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const handleConfirmPin = () => {
    const finalAddress =
      address || `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`
    onConfirm({
      address: finalAddress,
      coords,
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#031638]/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Pin ${accentLabel} Location on Map`}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90svh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:h-[640px] sm:max-w-2xl sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#06245B]/10 bg-[#06245B] px-4 py-3.5 text-white sm:px-5">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-xl text-white shadow-md"
                  style={{ backgroundColor: accentColor }}
                >
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-extrabold sm:text-base">
                    Pin {accentLabel} Location
                  </h3>
                  <p className="text-[11px] text-white/75">
                    Move the map to place the pin at your exact spot
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white/20"
                aria-label="Close map picker"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Map Area */}
            <div className="relative flex-1 overflow-hidden bg-[#F4F6FA]">
              <div ref={mapContainerRef} className="h-full w-full z-0" />

              {/* Search Bar Floating Over Map */}
              <div className="absolute inset-x-3 top-3 z-[450] sm:inset-x-4">
                <div className="relative">
                  <div className="flex items-center gap-2 rounded-2xl border border-[#06245B]/15 bg-white px-3.5 py-2.5 shadow-lg shadow-[#031638]/15">
                    <Search className="h-4 w-4 shrink-0 text-[#06245B]/50" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={`Search ${accentLabel.toLowerCase()} place, landmark or area...`}
                      className="w-full bg-transparent text-sm font-medium text-[#06245B] placeholder:text-[#06245B]/45 focus:outline-none"
                      aria-label={`Search ${accentLabel} location`}
                    />
                    {isSearching && (
                      <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#1458B8]" />
                    )}
                    {searchQuery && !isSearching && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('')
                          setSuggestions([])
                        }}
                        className="cursor-pointer rounded-full p-0.5 text-[#06245B]/45 hover:text-[#06245B]"
                        aria-label="Clear search"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Autocomplete Results Dropdown */}
                  {suggestions.length > 0 && (
                    <ul className="mt-1.5 max-h-52 overflow-y-auto rounded-2xl border border-[#06245B]/10 bg-white shadow-xl">
                      {suggestions.map((item) => (
                        <li key={item.place_id} className="border-b border-[#06245B]/5 last:border-b-0">
                          <button
                            type="button"
                            onClick={() => handleSelectSuggestion(item)}
                            className="flex w-full cursor-pointer items-start gap-2.5 px-4 py-2.5 text-left transition-colors hover:bg-[#F4F6FA]"
                          >
                            <MapPin
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: accentColor }}
                            />
                            <span className="text-xs font-medium leading-snug text-[#06245B] sm:text-[13px]">
                              {formatShortAddress(item.display_name)}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Uber-Style Fixed Center Pin Overlay */}
              <div
                className="pointer-events-none absolute top-1/2 left-1/2 z-[400] -translate-x-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                <div className="relative flex flex-col items-center">
                  {/* Pin Label Bubble */}
                  <span
                    className={`mb-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md transition-transform duration-150 ${
                      isDragging ? '-translate-y-2' : 'translate-y-0'
                    }`}
                    style={{ backgroundColor: accentColor }}
                  >
                    {isDragging ? 'Release to pin' : accentLabel}
                  </span>

                  {/* Pin Head + Stem */}
                  <div
                    className={`flex flex-col items-center transition-transform duration-150 ${
                      isDragging ? '-translate-y-2 scale-105' : 'translate-y-0 scale-100'
                    }`}
                  >
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white shadow-xl"
                      style={{ backgroundColor: accentColor }}
                    >
                      <span className="h-3 w-3 rounded-full bg-white" />
                    </span>
                    <span
                      className="-mt-0.5 h-4 w-1 rounded-b-full"
                      style={{ backgroundColor: accentColor }}
                    />
                  </div>

                  {/* Ground Shadow Dot */}
                  <span
                    className={`mt-0.5 h-1.5 rounded-full bg-[#031638]/40 transition-all duration-150 ${
                      isDragging ? 'w-3 opacity-35' : 'w-4 opacity-70'
                    }`}
                  />
                </div>
              </div>

              {/* Use My Current Location Button */}
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={isLocating}
                className="absolute bottom-24 right-3 z-[420] flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border border-[#06245B]/15 bg-white text-[#06245B] shadow-lg transition-colors hover:bg-[#F4F6FA] disabled:opacity-60 sm:right-3"
                aria-label="Use my current location"
                title="Use my current location"
              >
                {isLocating ? (
                  <Loader2 className="h-5 w-5 animate-spin text-[#1458B8]" />
                ) : (
                  <LocateFixed className="h-5 w-5 text-[#1458B8]" />
                )}
              </button>
            </div>

            {/* Bottom Confirmation Sheet */}
            <div className="border-t border-[#06245B]/10 bg-white px-4 py-4 sm:px-5">
              {geoError && (
                <p className="mb-2.5 rounded-xl bg-[#FFC928]/20 px-3 py-2 text-xs font-medium text-[#06245B]">
                  {geoError}
                </p>
              )}

              <div className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: accentColor }}
                >
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#06245B]/55">
                    Selected {accentLabel} Point
                  </p>
                  {isResolving ? (
                    <div className="mt-1 flex items-center gap-2 text-sm font-medium text-[#06245B]/60">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1458B8]" />
                      <span>Finding address...</span>
                    </div>
                  ) : (
                    <p className="mt-0.5 line-clamp-2 text-sm font-bold text-[#06245B]">
                      {address || `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`}
                    </p>
                  )}
                  <p className="mt-0.5 text-[11px] text-[#06245B]/50 tabular-nums">
                    GPS: {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
                  </p>
                </div>
              </div>

              <div className="mt-3.5 flex gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-xl border border-[#06245B]/15 px-4 py-3 text-sm font-bold text-[#06245B] transition-colors hover:bg-[#F4F6FA]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmPin}
                  disabled={isResolving}
                  className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold text-white shadow-lg transition-opacity hover:opacity-95 disabled:opacity-70"
                  style={{ backgroundColor: accentColor }}
                >
                  <Check className="h-4 w-4" />
                  <span>Confirm {accentLabel} Location</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
