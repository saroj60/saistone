import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Globe2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';
import { CORE_VALUES, HR_SERVICES } from '../data/siteData';

export function CompanyProfilePage() {
  const {
    siteInfo,
    ziaPartner,
    services,
    clients,
    leadership,
    whyChoosePoints,
    engagementModels,
    employerDocuments,
    candidateDocuments,
    internshipBenefits,
  } = useSiteData();

  const chairman = leadership[0];
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get('print') === '1') {
      const timer = window.setTimeout(() => window.print(), 650);
      return () => window.clearTimeout(timer);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-slatebg pb-16 print:bg-white print:pb-0">
      <PageSEO
        title="Company Profile (8-Page Brochure)"
        description="Official 8-page corporate company profile for SAI Stone HR Consultancy L.L.C - S.P.C — authorized recruiting agency in Abu Dhabi, UAE serving the MENA region."
      />

      {/* Screen-only toolbar */}
      <div className="sticky top-0 z-40 border-b border-navy-900/10 bg-white/95 px-4 py-3 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Website
          </Link>
          <div className="flex items-center gap-2.5">
            <span className="hidden text-xs text-navy-500 sm:inline">
              8-Page A4 Corporate Brochure
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-gold !px-5 !py-2 text-xs sm:text-sm"
            >
              <Download className="h-4 w-4" />
              Download PDF (A4)
            </button>
          </div>
        </div>
      </div>

      {/* 8 A4 Pages */}
      <div className="mx-auto flex max-w-[210mm] flex-col gap-8 px-3 py-8 print:max-w-none print:gap-0 print:p-0">
        {/* ================= PAGE 1: COVER ================= */}
        <section className="profile-page relative flex min-h-[560px] flex-col justify-between overflow-hidden rounded-2xl bg-navy-950 p-6 text-white shadow-xl sm:min-h-[297mm] sm:p-14 print:min-h-[297mm] print:p-14">
          <img
            src="/images/hero-abu-dhabi.jpg"
            alt="Abu Dhabi modern waterfront skyline"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-950/65 to-navy-950/95" />

          <div className="relative z-10 flex items-center justify-between">
            <BrandLogo variant="light" />
            <span className="rounded-full border border-gold-400/50 bg-navy-950/60 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-300">
              Corporate Profile
            </span>
          </div>

          <div className="relative z-10 my-auto max-w-2xl py-12">
            <div className="h-1 w-20 rounded-full bg-gold-400" />
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
              {siteInfo.badge}
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              Company <span className="italic text-gold-300">Profile</span>
            </h1>
            <p className="mt-5 text-lg font-medium text-white/90">
              {siteInfo.legalName}
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">
              {siteInfo.tagline} Strategic HR consultancy, skilled manpower recruitment across the
              UAE &amp; MENA region, and BHM/DHM hospitality internship placements.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-navy-950/60 p-4 backdrop-blur-sm sm:mt-10 sm:grid-cols-4 sm:p-5 print:grid-cols-4">
              <div>
                <p className="font-display text-3xl font-semibold text-gold-300">16+</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-wider text-white/70">
                  Years Exp.
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-white">{clients.length}+</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-wider text-white/70">
                  UAE Clients
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-white">{services.length}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-wider text-white/70">
                  Sectors
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-white">3</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-wider text-white/70">
                  Regional Hubs
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              {siteInfo.address}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-gold-400" />
              {siteInfo.phones[0]?.value}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="h-3.5 w-3.5 text-gold-400" />
              saistoneconsultancy.com
            </span>
          </div>
        </section>

        {/* ================= PAGE 2: ABOUT, VISION, MISSION & VALUES ================= */}
        <section className="profile-page flex min-h-0 flex-col justify-between rounded-2xl bg-white p-6 shadow-xl sm:min-h-[297mm] sm:p-12 print:min-h-[297mm] print:p-12">
          <div>
            <div className="flex items-center justify-between border-b border-navy-900/10 pb-4">
              <BrandLogo variant="dark" compact />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                02 • About Us
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 items-center gap-6 sm:grid-cols-12 print:grid-cols-12">
              <div className="sm:col-span-7 print:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Company Overview
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900">
                  A Legacy of Excellence in Human Resources
                </h2>
                <p className="mt-4 text-xs leading-relaxed text-navy-700">
                  <strong>{siteInfo.legalName}</strong> is an authorized recruiting agency and
                  human resource consulting firm located in <strong>Abu Dhabi, UAE</strong>. We
                  provide services, expertise, and resources to private and government sector
                  organizations operating across the MENA region.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-navy-700">
                  We are committed to meeting client requirements in a timely and cost-effective
                  manner—whether short- or long-term assignments, dedicated project crews, or ad
                  hoc staffing. Backed by over <strong>16 years of experience</strong>, we take
                  time to understand your culture and business goals before recommending tailored
                  solutions.
                </p>
              </div>
              <div className="sm:col-span-5 print:col-span-5">
                <img
                  src="/images/hero-clients.jpg"
                  alt="Corporate executives in Abu Dhabi"
                  className="h-52 w-full rounded-2xl object-cover shadow-md"
                />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 print:grid-cols-2">
              <div className="rounded-2xl border border-navy-900/10 bg-navy-950 p-6 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
                  Our Vision
                </p>
                <p className="mt-2 font-display text-lg italic leading-relaxed">
                  “To be a trusted and respected HR Consulting Firm recognized for excellence and
                  reliability.”
                </p>
              </div>
              <div className="rounded-2xl border border-gold-300 bg-gold-50/70 p-6 text-navy-900">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">
                  Our Mission
                </p>
                <p className="mt-2 font-display text-lg italic leading-relaxed">
                  “To develop long-term strategic partnerships and transform today’s challenges into
                  tomorrow’s success.”
                </p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-display text-2xl font-semibold text-navy-900">Core Values</h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2">
                {CORE_VALUES.map((val) => (
                  <div key={val.title} className="rounded-xl border border-navy-900/10 bg-slatebg p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                      <ShieldCheck className="h-4 w-4 text-gold-600" />
                      {val.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-navy-700">{val.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-display text-xl font-semibold text-navy-900">
                Regional Footprint
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-4 text-xs sm:grid-cols-3 print:grid-cols-3">
                <div className="rounded-xl border border-navy-900/10 p-4">
                  <p className="font-semibold text-navy-900">Abu Dhabi, UAE</p>
                  <p className="mt-1 text-navy-600">Corporate HQ managing UAE, Dubai, Al Ain &amp; MENA clients.</p>
                </div>
                <div className="rounded-xl border border-navy-900/10 p-4">
                  <p className="font-semibold text-navy-900">Kathmandu, Nepal</p>
                  <p className="mt-1 text-navy-600">Joint venture with ZIA International Services Pvt. Ltd.</p>
                </div>
                <div className="rounded-xl border border-navy-900/10 p-4">
                  <p className="font-semibold text-navy-900">India Operations</p>
                  <p className="mt-1 text-navy-600">Regional sourcing &amp; candidate screening coordination.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-navy-900/10 pt-3 text-[10px] text-navy-500">
            <span>{siteInfo.legalName}</span>
            <span>Page 2 of 8</span>
          </div>
        </section>

        {/* ================= PAGE 3: CHAIRMAN MESSAGE & LEADERSHIP ================= */}
        <section className="profile-page flex min-h-0 flex-col justify-between rounded-2xl bg-white p-6 shadow-xl sm:min-h-[297mm] sm:p-12 print:min-h-[297mm] print:p-12">
          <div>
            <div className="flex items-center justify-between border-b border-navy-900/10 pb-4">
              <BrandLogo variant="dark" compact />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                03 • Leadership
              </span>
            </div>

            {chairman && (
              <div className="mt-7 overflow-hidden rounded-2xl bg-navy-950 text-white shadow-md">
                <div className="grid grid-cols-1 items-stretch sm:grid-cols-12 print:grid-cols-12">
                  <div className="flex items-center justify-center bg-white p-3 sm:col-span-4 print:col-span-4">
                    <img
                      src={chairman.photo || '/images/leadership/indrajit-yadav.jpg'}
                      alt={chairman.name}
                      className="max-h-56 w-full object-contain"
                    />
                  </div>
                  <div className="p-6 sm:col-span-8 print:col-span-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
                      Message From Chairman
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold">{chairman.name}</h2>
                    <p className="text-xs text-gold-200">{chairman.role}</p>
                    <blockquote className="mt-3 border-l-2 border-gold-400 pl-3 font-display text-sm italic leading-relaxed text-white/90">
                      “We built this firm on a foundation of integrity, professionalism, and a
                      relentless commitment to bridging the gap between talent and opportunity.
                      We look forward to building lasting partnerships across the MENA region.”
                    </blockquote>
                    <p className="mt-3 text-[11px] text-white/70">
                      {chairman.phone} • {chairman.email}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8">
              <h3 className="font-display text-2xl font-semibold text-navy-900">
                Executive Leadership Team
              </h3>
              <p className="mt-1 text-xs text-navy-600">
                Guiding our recruitment, compliance, and cross-border operations across UAE, Nepal,
                and India.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 print:grid-cols-2">
                {leadership.slice(1).map((leader) => (
                  <div
                    key={leader.name}
                    className="overflow-hidden rounded-2xl border border-navy-900/10 bg-slatebg/50"
                  >
                    <div className="flex h-44 items-center justify-center bg-white p-2">
                      {leader.photo ? (
                        <img
                          src={leader.photo}
                          alt={leader.name}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-navy-900 font-display text-2xl font-semibold text-gold-300">
                          {leader.initials}
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h4 className="font-display text-lg font-semibold text-navy-900">
                        {leader.name}
                      </h4>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gold-600">
                        {leader.role}
                      </p>
                      <p className="mt-0.5 text-[10px] text-navy-500">{leader.region}</p>
                      <p className="mt-2 text-[11px] leading-relaxed text-navy-700">{leader.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-navy-900/10 pt-3 text-[10px] text-navy-500">
            <span>{siteInfo.legalName}</span>
            <span>Page 3 of 8</span>
          </div>
        </section>

        {/* ================= PAGE 4: SERVICES & PROCESS ================= */}
        <section className="profile-page flex min-h-0 flex-col justify-between rounded-2xl bg-white p-6 shadow-xl sm:min-h-[297mm] sm:p-12 print:min-h-[297mm] print:p-12">
          <div>
            <div className="flex items-center justify-between border-b border-navy-900/10 pb-4">
              <BrandLogo variant="dark" compact />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                04 • Services &amp; Process
              </span>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                Core Capabilities
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-navy-900">
                HR Consultancy &amp; Recruitment Services
              </h2>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2">
              {HR_SERVICES.map((svc) => (
                <div key={svc.id} className="rounded-xl border border-navy-900/10 bg-slatebg/60 p-4">
                  <h3 className="font-display text-base font-semibold text-navy-900">
                    {svc.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-navy-700">
                    {svc.description}
                  </p>
                  <ul className="mt-2.5 space-y-1 text-[10px] font-medium text-navy-800">
                    {svc.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3 w-3 shrink-0 text-gold-600" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <h3 className="font-display text-xl font-semibold text-navy-900">
                4-Step Recruitment Process
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 print:grid-cols-4">
                {[
                  ['01', 'Requirement Alignment', 'Capture exact skills, headcount & timelines.'],
                  ['02', 'Sourcing & Testing', 'Source via UAE, Nepal & India hubs and verify trades.'],
                  ['03', 'Screening & Checks', 'Credential verification, interviews & compliance.'],
                  ['04', 'Mobilization', 'Smooth visa, onboarding & post-placement support.'],
                ].map(([num, title, desc]) => (
                  <div key={num} className="rounded-xl bg-navy-950 p-3.5 text-white">
                    <span className="font-display text-2xl font-semibold text-gold-300">{num}</span>
                    <p className="mt-1.5 text-xs font-semibold">{title}</p>
                    <p className="mt-1 text-[10px] text-white/70">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <h3 className="font-display text-xl font-semibold text-navy-900">
                Engagement Models
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2">
                {engagementModels.map((m) => (
                  <div key={m.title} className="rounded-xl border border-gold-300/60 bg-gold-50/40 p-3.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-gold-700">
                      {m.badge}
                    </span>
                    <p className="font-display text-sm font-semibold text-navy-900">{m.title}</p>
                    <p className="mt-1 text-[10px] text-navy-700">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-navy-900/10 pt-3 text-[10px] text-navy-500">
            <span>{siteInfo.legalName}</span>
            <span>Page 4 of 8</span>
          </div>
        </section>

        {/* ================= PAGE 5: INDUSTRIES WE SERVE ================= */}
        <section className="profile-page flex min-h-0 flex-col justify-between rounded-2xl bg-white p-6 shadow-xl sm:min-h-[297mm] sm:p-12 print:min-h-[297mm] print:p-12">
          <div>
            <div className="flex items-center justify-between border-b border-navy-900/10 pb-4">
              <BrandLogo variant="dark" compact />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                05 • Industries Served
              </span>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                Specialized Sectors
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-navy-900">
                7 Core Industry Verticals
              </h2>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 print:grid-cols-3">
              <img src="/images/sector-construction.jpg" alt="Construction sector" className="h-28 w-full rounded-xl object-cover" />
              <img src="/images/sector-hospitality.jpg" alt="Hospitality sector" className="h-28 w-full rounded-xl object-cover" />
              <img src="/images/sector-healthcare.jpg" alt="Healthcare sector" className="h-28 w-full rounded-xl object-cover" />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 print:grid-cols-2">
              {services.map((sector, idx) => (
                <div
                  key={sector.id}
                  className={`rounded-xl border border-navy-900/10 bg-slatebg/50 p-4 ${
                    idx === services.length - 1 && services.length % 2 === 1 ? 'sm:col-span-2 print:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-semibold text-navy-900">
                      {sector.title}
                    </h3>
                    <span className="rounded-full bg-gold-50 px-2 py-0.5 text-[9px] font-bold text-gold-700">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] text-navy-600">{sector.description}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {sector.roles.map((r) => (
                      <span
                        key={r}
                        className="rounded-md bg-white px-2 py-0.5 text-[10px] font-medium text-navy-800 ring-1 ring-navy-900/10"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-navy-900/10 pt-3 text-[10px] text-navy-500">
            <span>{siteInfo.legalName}</span>
            <span>Page 5 of 8</span>
          </div>
        </section>

        {/* ================= PAGE 6: INTERNSHIP & JOINT VENTURE ================= */}
        <section className="profile-page flex min-h-0 flex-col justify-between rounded-2xl bg-white p-6 shadow-xl sm:min-h-[297mm] sm:p-12 print:min-h-[297mm] print:p-12">
          <div>
            <div className="flex items-center justify-between border-b border-navy-900/10 pb-4">
              <BrandLogo variant="dark" compact />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                06 • Internship &amp; JV
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12 print:grid-cols-12">
              <div className="sm:col-span-7 print:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                  BHM &amp; DHM Hospitality Program
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-navy-900">
                  Bridging Nepal to Gulf Hospitality
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-navy-700">
                  Leading manpower recruitment and student internship/placement management
                  specializing in the Hotel and Tourism industry. We place academically trained
                  <strong> BHM &amp; DHM students</strong> (minimum 5–6 semesters completed) from
                  Nepal into premier star properties across the Gulf region.
                </p>
                <blockquote className="mt-4 border-l-4 border-gold-500 bg-gold-50/70 px-4 py-2.5 font-display text-sm italic text-navy-900">
                  “Real-world experience at Ground Zero.”
                </blockquote>
              </div>
              <div className="sm:col-span-5 print:col-span-5">
                <img
                  src="/images/internship-nepali.jpg"
                  alt="Nepali hospitality student in Abu Dhabi"
                  className="h-52 w-full rounded-2xl object-cover object-top shadow-md"
                />
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3 print:grid-cols-3">
              {[
                ['For Students', internshipBenefits.students],
                ['For Institutions', internshipBenefits.institutions],
                ['For Hotels', internshipBenefits.hotels],
              ].map(([title, items]) => (
                <div key={title as string} className="rounded-xl border border-navy-900/10 bg-slatebg/60 p-4">
                  <h3 className="font-display text-sm font-semibold text-navy-900">
                    {title as string}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-[10px] leading-snug text-navy-700">
                    {(items as string[]).slice(0, 5).map((b) => (
                      <li key={b} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-gold-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Joint Venture */}
            <div className="mt-8 rounded-2xl bg-navy-950 p-7 text-white">
              <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12 print:grid-cols-12">
                <div className="sm:col-span-8 print:col-span-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
                    International Joint Venture
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">{ziaPartner.name}</h3>
                  <p className="mt-1 text-xs text-gold-200">{ziaPartner.location}</p>
                  <p className="mt-3 text-xs leading-relaxed text-white/75">
                    Working together in strategic partnership to source, train, trade-test, and
                    deploy top-tier skilled manpower and hospitality interns from Nepal to fulfill
                    the growing demands of the MENA region’s dynamic sectors.
                  </p>
                </div>
                <div className="flex justify-center sm:col-span-4 sm:justify-end print:col-span-4 print:justify-end">
                  <div className="rounded-2xl bg-white p-4">
                    <img
                      src={ziaPartner.logo}
                      alt={ziaPartner.name}
                      className="h-20 w-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-navy-900/10 pt-3 text-[10px] text-navy-500">
            <span>{siteInfo.legalName}</span>
            <span>Page 6 of 8</span>
          </div>
        </section>

        {/* ================= PAGE 7: ESTEEMED CLIENTS ================= */}
        <section className="profile-page flex min-h-0 flex-col justify-between rounded-2xl bg-white p-6 shadow-xl sm:min-h-[297mm] sm:p-12 print:min-h-[297mm] print:p-12">
          <div>
            <div className="flex items-center justify-between border-b border-navy-900/10 pb-4">
              <BrandLogo variant="dark" compact />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                07 • Client Portfolio
              </span>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                Trusted By Industry Leaders
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-navy-900">
                Our Esteemed Clients ({clients.length})
              </h2>
              <p className="mt-1 text-xs text-navy-600">
                Proudly partnering with leading contracting, MEP, security, hospitality, retail,
                and industrial enterprises across Abu Dhabi, Dubai, Al Ain, and the wider UAE.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 print:grid-cols-3">
              {clients.map((client) => (
                <div
                  key={client.name}
                  className="flex flex-col justify-between rounded-xl border border-navy-900/10 bg-white p-3.5 shadow-xs"
                >
                  <div className="flex h-16 items-center justify-center rounded-lg bg-white px-2">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-h-12 w-auto max-w-full object-contain"
                    />
                  </div>
                  <div className="mt-2 border-t border-navy-900/5 pt-2 text-center">
                    <p className="truncate font-display text-[11px] font-semibold text-navy-900">
                      {client.name}
                    </p>
                    <p className="text-[9px] text-gold-700">{client.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-navy-900/10 pt-3 text-[10px] text-navy-500">
            <span>{siteInfo.legalName}</span>
            <span>Page 7 of 8</span>
          </div>
        </section>

        {/* ================= PAGE 8: CHECKLISTS & CONTACT ================= */}
        <section className="profile-page flex min-h-0 flex-col justify-between rounded-2xl bg-navy-950 p-6 text-white shadow-xl sm:min-h-[297mm] sm:p-12 print:min-h-[297mm] print:p-12">
          <div>
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <BrandLogo variant="light" compact />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
                08 • Partner With Us
              </span>
            </div>

            <div className="mt-7">
              <h2 className="font-display text-3xl font-semibold">
                Why Choose <span className="italic text-gold-300">SAI Stone Consultancy</span>
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 print:grid-cols-2">
                {whyChoosePoints.map((pt) => (
                  <div key={pt.title} className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm font-semibold text-gold-300">{pt.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">{pt.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-300">
                  Employer Document Checklist
                </p>
                <ul className="mt-3 space-y-2 text-[11px] text-white/85">
                  {employerDocuments.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-300">
                  Candidate Document Checklist
                </p>
                <ul className="mt-3 space-y-2 text-[11px] text-white/85">
                  {candidateDocuments.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact Box */}
            <div className="mt-8 rounded-2xl border border-gold-400/40 bg-white p-7 text-navy-900">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                Contact Our Headquarters
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold">
                Ready to Transform Your Workforce?
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 print:grid-cols-2">
                <div className="space-y-2">
                  <p className="flex items-center gap-2 font-semibold">
                    <MapPin className="h-4 w-4 text-gold-600" />
                    {siteInfo.address}
                  </p>
                  <p className="text-navy-600">{siteInfo.officeHours}</p>
                  <p className="text-navy-600">Serving Abu Dhabi, Dubai, Al Ain &amp; MENA</p>
                </div>
                <div className="space-y-1.5">
                  {siteInfo.phones.map((p) => (
                    <p key={p.value} className="flex items-center gap-2 font-medium">
                      <Phone className="h-3.5 w-3.5 text-gold-600" />
                      {p.value} ({p.label})
                    </p>
                  ))}
                  {siteInfo.emails.slice(0, 2).map((em) => (
                    <p key={em.value} className="flex items-center gap-2 font-medium">
                      <Mail className="h-3.5 w-3.5 text-gold-600" />
                      {em.value}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[10px] text-white/60">
            <span>© {new Date().getFullYear()} {siteInfo.brandName} HR Consultancy</span>
            <span>saistoneconsultancy.com • Page 8 of 8</span>
          </div>
        </section>
      </div>
    </div>
  );
}
