import { Link } from 'react-router-dom';
import {
  Download,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useSiteData } from '../context/SiteDataContext';

export function Footer() {
  const { siteInfo, services } = useSiteData();
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="SAI STONE HR Consultancy">
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              {siteInfo.legalName} — an authorized recruiting agency in Abu Dhabi delivering
              strategic HR consulting, skilled manpower solutions, and BHM/DHM hospitality
              internships across the MENA region.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteInfo.chairmanLinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-gold-400 hover:text-gold-300"
                aria-label="Connect with Chairman on LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={siteInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-gold-400 hover:text-gold-300"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={siteInfo.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/85 transition hover:border-gold-400 hover:text-gold-300"
              >
                <Download className="h-3.5 w-3.5" />
                Company Profile (PDF, 57 MB)
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                <Link to="/about" className="transition hover:text-gold-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-gold-300">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/clients" className="transition hover:text-gold-300">
                  Our Clients
                </Link>
              </li>
              <li>
                <Link to="/internship" className="transition hover:text-gold-300">
                  Internship Program
                </Link>
              </li>
              <li>
                <Link to="/leadership" className="transition hover:text-gold-300">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-gold-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Core Sectors
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="transition hover:text-gold-300"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Abu Dhabi HQ
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{siteInfo.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <div className="space-y-1">
                  {siteInfo.phones.map((p) => (
                    <a key={p.value} href={p.href} className="block transition hover:text-gold-300">
                      {p.value}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <div className="space-y-1 break-all">
                  {siteInfo.emails.slice(0, 2).map((em, idx) => (
                    <a
                      key={em.value}
                      href={em.href}
                      className={`block transition hover:text-gold-300 ${
                        idx > 0 ? 'text-xs text-white/60' : ''
                      }`}
                    >
                      {em.value}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/55 sm:flex-row sm:pr-40">
          <p>© {new Date().getFullYear()} {siteInfo.brandName} HR Consultancy. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="transition hover:text-gold-300">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition hover:text-gold-300">
              Terms of Service
            </Link>
            <Link to="/admin" className="font-semibold text-gold-400 transition hover:text-gold-300">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
