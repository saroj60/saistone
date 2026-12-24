import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Handshake, MapPin } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';

const FILTERS = ['All', 'Abu Dhabi', 'Dubai', 'Al Ain', 'UAE'];

export function ClientsPage() {
  const { clients: CLIENTS, ziaPartner: ZIA_PARTNER } = useSiteData();
  const [locationFilter, setLocationFilter] = useState('All');

  const visibleClients =
    locationFilter === 'All'
      ? CLIENTS
      : CLIENTS.filter((c) => c.location === locationFilter);

  return (
    <div className="bg-white">
      <PageSEO
        title="Our Esteemed Clients & Joint Venture Partner"
        description="Explore 17+ leading UAE organizations partnered with SAI STONE HR Consultancy and our Nepal joint venture ZIA International Services Pvt. Ltd."
        keywords="SAI STONE Clients, ZIA International Services Nepal, Trojan Construction Recruitment, UAE Manpower Clients"
        image="/images/hero-clients.jpg"
      />
      <PageHero
        eyebrow="Our Esteemed Clients"
        title="Trusted by Industry Leaders"
        subtitle="Proudly partnering with 17+ leading contracting, engineering, security, retail, and industrial organizations across the United Arab Emirates."
        backgroundImage="/images/hero-clients.jpg"
        backgroundAlt="Business executives shaking hands in a sunlit UAE glass corporate atrium"
      />

      {/* Joint Venture Spotlight */}
      <section className="border-b border-navy-900/10 bg-slatebg py-16">
        <div className="container-x">
          <div className="overflow-hidden rounded-3xl bg-navy-950 p-8 text-white shadow-xl sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-gold-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                  <Handshake className="h-3.5 w-3.5" />
                  International Joint Venture
                </div>
                <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                  ZIA International Services Pvt. Ltd
                </h2>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-gold-300">
                  <MapPin className="h-4 w-4" />
                  Kathmandu, Nepal
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
                  Working together in strategic joint venture to source, trade-test, train, and
                  deploy top-tier skilled manpower and hospitality talent from Nepal to fulfill
                  the growing demands of the MENA region’s dynamic sectors.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <div className="inline-flex flex-col items-center rounded-2xl border border-white/15 bg-white/95 p-6 text-center shadow-lg">
                  <img
                    src={ZIA_PARTNER.logo}
                    alt={`${ZIA_PARTNER.name} logo`}
                    className="h-24 w-auto max-w-[200px] object-contain"
                  />
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Globe2 className="h-4 w-4 text-gold-600" />
                    UAE ↔ Nepal Bridge
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Directory */}
      <section className="py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <span className="eyebrow">Client Portfolio</span>
              <h2 className="mt-2 text-3xl font-semibold text-navy-900">
                {CLIENTS.length} Partner Organizations
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocationFilter(loc)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    locationFilter === loc
                      ? 'bg-navy-900 text-white'
                      : 'border border-navy-900/15 bg-white text-navy-700 hover:border-gold-500'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleClients.map((client) => (
              <div
                key={client.name}
                className="group card-elevated flex flex-col justify-between p-6 hover:-translate-y-0.5 hover:border-gold-400/60 hover:shadow-lg"
              >
                <div>
                  <div className="relative flex h-28 items-center justify-center rounded-xl border border-navy-900/5 bg-white p-4">
                    {client.featured && (
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-gold-50 px-2.5 py-0.5 text-[10px] font-semibold text-gold-700">
                        Key Partner
                      </span>
                    )}
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="max-h-20 w-auto max-w-full object-contain transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-navy-900">
                    {client.name}
                  </h3>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-navy-900/10 pt-3 text-xs">
                  <span className="text-navy-600">{client.sector}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-gold-600">
                    <MapPin className="h-3.5 w-3.5" />
                    {client.location}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link to="/contact" className="btn-gold">
              Become a Client Partner
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
