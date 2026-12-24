import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BUSINESS, NAV_LINKS, SERVICES, VEHICLES, buildWhatsAppUrl } from '../data/business'
import { BrandLogo } from './BrandLogo'

export function Footer({ onSelectVehicle }) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Jaiswal Travels, I would like to book a vehicle.'
  )

  return (
    <footer className="bg-[#031638] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Jaiswal Travels Home" className="inline-block">
              <BrandLogo variant="light" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              {BUSINESS.secondaryTagline} Comfortable local, airport, outstation, wedding and group car rental services near Newtown, Kolkata.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-5 py-2.5 text-xs font-extrabold text-[#031638] transition-colors hover:bg-[#ffda66]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Book on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#FFC928]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  Book Now
                </a>
              </li>
            </ul>
          </div>

          {/* Vehicle Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#FFC928]">
              Our Vehicles
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {VEHICLES.map((vehicle) => (
                <li key={vehicle.id}>
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(vehicle.id)}
                    className="cursor-pointer text-left text-white/75 transition-colors hover:text-white"
                  >
                    {vehicle.displayName} — {vehicle.seats} ({vehicle.rateLabel})
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#FFC928]">
              Services &amp; Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition-colors hover:text-white">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
              <a
                href={`tel:+91${BUSINESS.primaryPhone}`}
                className="flex items-center gap-2 font-semibold text-white hover:text-[#FFC928]"
              >
                <Phone className="h-4 w-4 text-[#E5252A]" />
                {BUSINESS.primaryPhone}
              </a>
              <a
                href={`tel:+91${BUSINESS.secondaryPhone}`}
                className="flex items-center gap-2 font-semibold text-white hover:text-[#FFC928]"
              >
                <Phone className="h-4 w-4 text-[#1458B8]" />
                {BUSINESS.secondaryPhone}
              </a>
              <p className="flex items-start gap-2 pt-1 text-white/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC928]" />
                <span>{BUSINESS.locationShort}, West Bengal</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center text-xs text-white/60 sm:flex-row sm:text-left">
          <p>© 2026 Jaiswal Travels. All Rights Reserved.</p>
          <p className="font-medium text-white/75">{BUSINESS.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
