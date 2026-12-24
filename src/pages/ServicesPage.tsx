import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Check,
  Globe2,
  Headphones,
  Layers,
  Search,
  Users,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { SectorIcon } from '../components/SectorIcon';
import { useSiteData } from '../context/SiteDataContext';
import { HR_SERVICES } from '../data/siteData';

const HR_ICON_MAP = {
  Users,
  Search,
  Globe2,
  Briefcase,
  Layers,
  Headphones,
};

export function ServicesPage() {
  const {
    services: SERVICES,
    employerDocuments: EMPLOYER_DOCUMENTS,
    candidateDocuments: CANDIDATE_DOCUMENTS,
  } = useSiteData();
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
        title="Manpower & Recruitment Services Across 7 Sectors"
        description="Skilled and semi-skilled manpower for Construction, Hospitality & Catering, Medical Professionals, Hospital Maintenance, Security, Supermarket Staffing, and Agriculture in the UAE."
        keywords="Construction Manpower UAE, Hospitality Staffing Abu Dhabi, Nurses Recruitment UAE, Security Guards Dubai, Supermarket Staffing UAE"
        image="/images/sector-construction.jpg"
      />
      <PageHero
        eyebrow="Our Services"
        title="HR Consultancy & Recruitment Services"
        subtitle="Manpower recruitment, executive search, overseas sourcing, strategic HR advisory, and flexible workforce solutions for organizations across Abu Dhabi, the UAE, and the MENA region."
        backgroundImage="/images/sector-construction.jpg"
        backgroundAlt="Civil engineers reviewing plans at a UAE construction tower project"
      />

      {/* Core 6 HR Services Grid */}
      <section className="border-b border-navy-900/10 bg-slatebg py-16 lg:py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Core Capabilities</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
              End-to-End Recruitment &amp; HR Solutions
            </h2>
            <p className="mt-3 text-sm text-navy-700/80 sm:text-base">
              Six focused service pillars built around integrity, speed, and long-term partnership.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HR_SERVICES.map((svc) => {
              const Icon = HR_ICON_MAP[svc.icon];
              return (
                <div key={svc.id} className="group card-elevated flex flex-col p-7 hover:-translate-y-1 hover:border-gold-400/60">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-300 transition group-hover:bg-gold-500 group-hover:text-navy-950">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-navy-900">{svc.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-700/80">
                    {svc.description}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-navy-900/10 pt-4 text-xs font-medium text-navy-800">
                    {svc.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-gold-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick-jump pill bar */}
      <div className="sticky top-20 z-30 border-b border-navy-900/10 bg-white/95 backdrop-blur-md">
        <div className="container-x flex gap-2 overflow-x-auto py-3.5">
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="shrink-0 rounded-full border border-navy-900/10 bg-slatebg px-4 py-1.5 text-xs font-semibold text-navy-800 transition hover:border-gold-500 hover:bg-gold-50 hover:text-navy-950"
            >
              {service.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Detailed Sectors */}
      <section className="py-16 lg:py-24">
        <div className="container-x space-y-12">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-36 overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-[0_6px_30px_-16px_rgba(15,43,71,0.18)]"
            >
              <div
                className={`grid items-stretch gap-0 ${
                  service.image ? 'lg:grid-cols-12' : ''
                }`}
              >
                {service.image && (
                  <div
                    className={`relative min-h-[260px] lg:col-span-5 ${
                      index % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={service.image}
                      alt={`${service.title} professionals`}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent" />
                  </div>
                )}

                <div
                  className={`flex flex-col justify-between p-7 sm:p-10 ${
                    service.image ? 'lg:col-span-7' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-300">
                        <SectorIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-gold-50 px-3.5 py-1 text-xs font-semibold text-gold-700">
                        Sector 0{index + 1}
                      </span>
                    </div>

                    <h2 className="mt-5 text-2xl font-semibold text-navy-900 sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-navy-700/85">
                      {service.description}
                    </p>

                    <div className="mt-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-500">
                        Key Roles Supplied
                      </p>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {service.roles.map((role) => (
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

                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-navy-900/10 bg-white px-3 py-1 text-xs font-medium text-navy-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-navy-900/10 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-navy-600">
                      Short-term, long-term &amp; project-based mobilization
                    </span>
                    <Link
                      to={`/contact?tab=employer&sector=${encodeURIComponent(service.shortTitle)}`}
                      className="btn-navy !px-5 !py-2.5 text-xs sm:text-sm"
                    >
                      Request {service.shortTitle.split(' ')[0]} Staff
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Required Documents Checklist */}
      <section className="border-t border-navy-900/10 bg-slatebg py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Documentation Guide</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
              Required Documents Checklist
            </h2>
            <p className="mt-3 text-sm text-navy-700/80 sm:text-base">
              Prepare these documents in advance to accelerate overseas recruitment, screening,
              and visa mobilization.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="card-elevated p-7 sm:p-8">
              <h3 className="text-2xl font-semibold text-navy-900">For Employers</h3>
              <p className="mt-1 text-sm text-navy-600">
                To initiate manpower sourcing &amp; demand letter processing:
              </p>
              <ul className="mt-5 space-y-3">
                {EMPLOYER_DOCUMENTS.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 text-sm text-navy-800">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact?tab=employer" className="btn-navy mt-7 !py-2.5 text-sm">
                Submit Manpower Request
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="card-elevated p-7 sm:p-8">
              <h3 className="text-2xl font-semibold text-navy-900">For Job Seekers</h3>
              <p className="mt-1 text-sm text-navy-600">
                To register for UAE &amp; MENA skilled or general roles:
              </p>
              <ul className="mt-5 space-y-3">
                {CANDIDATE_DOCUMENTS.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 text-sm text-navy-800">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact?tab=candidate" className="btn-gold mt-7 !py-2.5 text-sm">
                Register &amp; Upload CV
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
