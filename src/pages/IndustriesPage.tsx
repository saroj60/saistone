import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { SectorIcon } from '../components/SectorIcon';
import { useSiteData } from '../context/SiteDataContext';

export function IndustriesPage() {
  const { services } = useSiteData();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
    }
  }, [hash]);

  return (
    <div className="bg-white">
      <PageSEO
        title="Industries We Serve | UAE & MENA Recruitment Sectors"
        description="Specialized recruitment for the industries actively supported by SAI Stone Consultancy: Construction, Hospitality & Catering, Medical Professionals, Hospital Maintenance, Security, Supermarket Staffing, and Agriculture."
        keywords="Construction Recruitment UAE, Hospitality Staffing Abu Dhabi, Healthcare Recruitment UAE, Security Services Staffing Dubai, Supermarket Staffing UAE"
        image="/images/sector-construction.jpg"
      />
      <PageHero
        eyebrow="Industries We Serve"
        title="Specialized Manpower Across 7 Supported Sectors"
        subtitle="We focus exclusively on the industries we actively serve — delivering vetted, skilled, semi-skilled, and general workforce tailored to real operational demands."
        backgroundImage="/images/sector-healthcare.jpg"
        backgroundAlt="Professionals representing key industries served in Abu Dhabi"
      />

      {/* Quick-jump bar */}
      <div className="sticky top-20 z-30 border-b border-navy-900/10 bg-white/95 backdrop-blur-md">
        <div className="container-x flex gap-2 overflow-x-auto py-3.5">
          {services.map((sector) => (
            <a
              key={sector.id}
              href={`#${sector.id}`}
              className="shrink-0 rounded-full border border-navy-900/10 bg-slatebg px-4 py-1.5 text-xs font-semibold text-navy-800 transition hover:border-gold-500 hover:bg-gold-50 hover:text-navy-950"
            >
              {sector.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Industry cards */}
      <section className="py-16 lg:py-24">
        <div className="container-x space-y-12">
          {services.map((sector, index) => (
            <article
              key={sector.id}
              id={sector.id}
              className="scroll-mt-36 overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-[0_8px_30px_-16px_rgba(15,43,71,0.18)]"
            >
              <div className={`grid items-stretch gap-0 ${sector.image ? 'lg:grid-cols-12' : ''}`}>
                {sector.image && (
                  <div
                    className={`relative min-h-[260px] lg:col-span-5 ${
                      index % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={sector.image}
                      alt={`${sector.title} workforce`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
                  </div>
                )}

                <div
                  className={`flex flex-col justify-between p-7 sm:p-10 ${
                    sector.image ? 'lg:col-span-7' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-300">
                        <SectorIcon name={sector.icon} className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-gold-50 px-3.5 py-1 text-xs font-semibold text-gold-700">
                        Industry 0{index + 1}
                      </span>
                    </div>

                    <h2 className="mt-5 text-2xl font-semibold text-navy-900 sm:text-3xl">
                      {sector.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-navy-700/85">
                      {sector.description}
                    </p>

                    <div className="mt-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-500">
                        Roles We Supply
                      </p>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {sector.roles.map((role) => (
                          <div
                            key={role}
                            className="flex items-center gap-2.5 rounded-xl bg-slatebg px-3.5 py-2.5 text-sm font-medium text-navy-900"
                          >
                            <Check className="h-4 w-4 shrink-0 text-gold-600" />
                            <span>{role}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy-900/10 pt-6">
                    <div className="flex flex-wrap gap-2">
                      {sector.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full border border-navy-900/10 bg-slatebg px-3 py-1 text-xs font-medium text-navy-700"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <Link
                        to={`/hire-talent?industry=${encodeURIComponent(sector.shortTitle)}`}
                        className="btn-gold !px-5 !py-2.5 text-xs sm:text-sm"
                      >
                        Hire Talent
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link to="/careers" className="btn-outline-navy !px-4 !py-2.5 text-xs sm:text-sm">
                        Submit CV
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
