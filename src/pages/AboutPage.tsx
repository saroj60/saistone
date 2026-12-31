import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, Compass, Globe2, Linkedin, Mail, MapPin, Phone, ShieldCheck, Target } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';
import { CORE_VALUES } from '../data/siteData';

export function AboutPage() {
  const { leadership: LEADERSHIP, siteInfo: SITE_INFO, clients, whyChoosePoints } = useSiteData();
  return (
    <div className="bg-white">
      <PageSEO
        title="About Us | Authorized Recruiting Agency in Abu Dhabi"
        description="Learn about SAI Stone HR Consultancy L.L.C - S.P.C — over 16 years of HR consulting and manpower recruitment across the UAE, Nepal, India, and the MENA region."
        keywords="About SAI STONE HR Consultancy, Authorized Recruiting Agency Abu Dhabi, HR Consulting UAE"
        image="/images/hero-about.jpg"
      />
      <PageHero
        eyebrow="About Us"
        title="A Legacy of Excellence in HR & Recruitment"
        subtitle="Discover the principles, regional expertise, and strategic partnerships that drive our excellence in workforce solutions across the MENA region."
        backgroundImage="/images/hero-about.jpg"
        backgroundAlt="Executive corporate boardroom overlooking the Abu Dhabi skyline"
      />

      {/* Company Overview */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow">Who We Are</span>
              <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
                {SITE_INFO.legalName}
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-navy-700/85">
                <p>
                  <strong>{SITE_INFO.legalName}</strong> is an authorized recruiting agency and
                  human resource consulting firm located in <strong>Abu Dhabi, UAE</strong>. We
                  provide services, expertise, and resources to private and government sector
                  organizations operating across the MENA region.
                </p>
                <p>
                  We are committed to meeting the needs of our clients in a timely and
                  cost-effective manner. Our goal is to offer the option that best suits your
                  operational priorities — whether a short- or long-term assignment, a dedicated
                  project workforce, or ad hoc staffing. Our research effectiveness, innovation,
                  flexibility, and professionalism make us a powerful and dependable resource.
                </p>
                <p>
                  We take the time to develop strong working relationships by understanding your
                  business, your requirements, and your company culture. Supported by{' '}
                  <strong>over 16 years of experience</strong> in human resources and business,
                  we recommend practical solutions and stand alongside clients through seamless
                  implementation.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-slatebg p-4 shadow-sm">
                <img
                  src="/images/hero-clients.jpg"
                  alt="HR consultants and corporate executives collaborating inside a sunlit Abu Dhabi office"
                  className="h-64 w-full rounded-2xl object-cover object-center"
                />
                <div className="grid grid-cols-2 gap-4 p-4">
                  <div className="rounded-xl bg-white p-4 text-center shadow-sm">
                    <p className="font-display text-3xl font-semibold text-navy-900">16+</p>
                    <p className="mt-1 text-xs font-medium text-navy-600">Years in HR</p>
                  </div>
                  <div className="rounded-xl bg-white p-4 text-center shadow-sm">
                    <p className="font-display text-3xl font-semibold text-gold-600">
                      {clients.length}+
                    </p>
                    <p className="mt-1 text-xs font-medium text-navy-600">UAE Partners</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-slatebg py-20">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="card-elevated p-8 sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-300">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-navy-900">Our Vision</h3>
              <p className="mt-3 font-display text-xl italic leading-relaxed text-navy-800">
                “To be a trusted and respected HR Consulting Firm recognized for excellence and
                reliability.”
              </p>
            </div>

            <div className="card-elevated p-8 sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-navy-950">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-navy-900">Our Mission</h3>
              <p className="mt-3 font-display text-xl italic leading-relaxed text-navy-800">
                “To develop long-term strategic partnerships and transform today’s challenges into
                tomorrow’s success.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values & Why Choose Us */}
      <section className="py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Core Values</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
              Principles That Guide Every Placement
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => (
              <div key={val.title} className="card-elevated p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy-900">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700/80">{val.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-navy-950 p-8 text-white sm:p-10 lg:p-12">
            <span className="eyebrow-light">Why Choose SAI Stone Consultancy</span>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Trusted Expertise Built Over 16+ Years
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {whyChoosePoints.map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <CheckCircle2 className="h-5 w-5 text-gold-400" />
                  <h3 className="mt-3 font-sans text-base font-semibold text-white">
                    {pt.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{pt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key People — Chairman Spotlight */}
      <section className="bg-slatebg py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Key People</span>
              <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
                Message From the Chairman
              </h2>
            </div>
            <Link to="/leadership" className="btn-outline-navy shrink-0 self-start sm:self-auto">
              View Full Leadership Team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {(() => {
            const chairman = LEADERSHIP[0];
            return (
              <article className="mt-10 overflow-hidden rounded-3xl bg-navy-950 text-white shadow-xl">
                <div className="grid items-stretch gap-0 lg:grid-cols-12">
                  {/* Big Portrait Stage */}
                  <div className="relative flex min-h-[340px] items-center justify-center bg-white p-4 lg:col-span-5 lg:min-h-[420px]">
                    <img
                      src={chairman.photo}
                      alt={chairman.name}
                      className="max-h-[400px] w-full object-contain object-center"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-medium text-white shadow-sm">
                      <MapPin className="h-3.5 w-3.5 text-gold-400" />
                      {chairman.region}
                    </span>
                  </div>

                  {/* Chairman Details */}
                  <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-12">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                      {chairman.role}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
                      {chairman.name}
                    </h3>
                    <blockquote className="mt-5 border-l-2 border-gold-400 pl-5 font-display text-lg italic leading-relaxed text-white/90 sm:text-xl">
                      “We built this firm on a foundation of integrity, professionalism, and a
                      relentless commitment to bridging the gap between talent and opportunity.”
                    </blockquote>
                    <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
                      {chairman.bio}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3">
                      {chairman.linkedin && (
                        <a
                          href={chairman.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-xs font-semibold text-navy-950 transition hover:bg-gold-400 sm:text-sm"
                        >
                          <Linkedin className="h-4 w-4" />
                          LinkedIn
                        </a>
                      )}
                      {chairman.email && (
                        <a
                          href={`mailto:${chairman.email}`}
                          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 sm:text-sm"
                        >
                          <Mail className="h-4 w-4" />
                          {chairman.email}
                        </a>
                      )}
                      {chairman.phone && (
                        <a
                          href={`tel:${chairman.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 sm:text-sm"
                        >
                          <Phone className="h-4 w-4" />
                          {chairman.phone}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })()}
        </div>
      </section>

      {/* Regional Footprint */}
      <section className="py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Regional Footprint</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
              Connecting Talent Across Borders
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="card-elevated p-7">
              <Building2 className="h-6 w-6 text-gold-600" />
              <h3 className="mt-4 text-xl font-semibold text-navy-900">Abu Dhabi, UAE</h3>
              <p className="mt-2 text-sm text-navy-700/80">
                Corporate Headquarters on Electra Street managing MENA client relations,
                compliance, deployment, and executive HR advisory.
              </p>
            </div>
            <div className="card-elevated p-7">
              <Globe2 className="h-6 w-6 text-gold-600" />
              <h3 className="mt-4 text-xl font-semibold text-navy-900">Kathmandu, Nepal</h3>
              <p className="mt-2 text-sm text-navy-700/80">
                Joint venture with ZIA International Services Pvt. Ltd sourcing skilled manpower
                and BHM/DHM hospitality interns.
              </p>
            </div>
            <div className="card-elevated p-7">
              <Globe2 className="h-6 w-6 text-gold-600" />
              <h3 className="mt-4 text-xl font-semibold text-navy-900">India Operations</h3>
              <p className="mt-2 text-sm text-navy-700/80">
                Regional recruitment coordination supporting technical, construction, healthcare,
                and hospitality staffing pipelines.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link to="/services" className="btn-navy">
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-outline-navy">
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
