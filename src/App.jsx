import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { VehicleFleet } from './components/VehicleFleet'
import { BookingSection } from './components/BookingSection'
import { ServicesSection } from './components/ServicesSection'
import { WhyChooseSection } from './components/WhyChooseSection'
import { GallerySection } from './components/GallerySection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { FloatingActions } from './components/FloatingActions'

export default function App() {
  const [selectedVehicleId, setSelectedVehicleId] = useState('innova-crysta')
  const [selectedJourneyType, setSelectedJourneyType] = useState('Local')

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleSelectVehicle = useCallback(
    (vehicleId) => {
      setSelectedVehicleId(vehicleId)
      scrollToBooking()
    },
    [scrollToBooking]
  )

  const handleEnquireService = useCallback(
    (journeyType) => {
      setSelectedJourneyType(journeyType)
      scrollToBooking()
    },
    [scrollToBooking]
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#06245B]">
        <Navbar onBookClick={scrollToBooking} />

        <main>
          <HeroSection
            onBookClick={scrollToBooking}
            onSelectVehicle={handleSelectVehicle}
          />

          <VehicleFleet onSelectVehicle={handleSelectVehicle} />

          <BookingSection
            selectedVehicleId={selectedVehicleId}
            selectedJourneyType={selectedJourneyType}
          />

          <ServicesSection onEnquireService={handleEnquireService} />

          <WhyChooseSection />

          <GallerySection />

          <ContactSection onBookClick={scrollToBooking} />
        </main>

        <Footer onSelectVehicle={handleSelectVehicle} />

        <FloatingActions />
      </div>
    </MotionConfig>
  )
}
