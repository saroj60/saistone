import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Globe2,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SectorIcon } from '../components/SectorIcon';
import { PageSEO } from '../components/PageSEO';

const RECRUITMENT_STEPS = [
  {
    step: '01',
    title: 'Requirement Alignment',
    desc: 'We consult directly with your team to capture exact trade skills, headcount, compliance needs, and mobilization timelines.',
  },
  {
    step: '02',
    title: 'Sourcing & Trade Testing',
    desc: 'Candidates are sourced through our UAE, Nepal (ZIA International), and India hubs and evaluated for practical job readiness.',
  },
  {
    step: '03',
    title: 'Screening & Compliance',
    desc: 'Shortlisted profiles undergo credential verification, background checks, interviews, and full regulatory documentation.',
  },
  {
    step: '04',
    title: 'Mobilization & Support',
    desc: 'Smooth visa processing, onboarding coordination, and ongoing post-placement support to guarantee project continuity.',
  },
];

function getHeroSlides(badge: string) {
  return [
    {
      image: '/images/hero-abu-dhabi.jpg',
      alt: 'Abu Dhabi modern waterfront skyline illuminated at twilight',
      badge,
      label: 'Abu Dhabi HQ',
    },
    {
      image: '/images/sector-construction.jpg',
      alt: 'Civil engineers reviewing architectural plans on a UAE construction tower project',
      badge: 'Construction & Engineering Manpower',
      label: 'Construction',
    },
    {
      image: '/images/sector-hospitality.jpg',
      alt: 'Five-star hotel hospitality team welcoming guests in Abu Dhabi',
      badge: 'Hospitality & BHM/DHM Internships',
      label: 'Hospitality',
    },
    {
      image: '/images/sector-healthcare.jpg',
      alt: 'Qualified nurses and doctors walking through a sunlit modern hospital in Abu Dhabi',
      badge: 'Qualified Healthcare Professionals',
      label: 'Healthcare',
    },
    {
      image: '/images/hero-clients.jpg',
      alt: 'Business executives shaking hands in a sunlit UAE corporate glass atrium',
      badge: 'Trusted by UAE Industry Leaders',
      label: 'Partnerships',
    },
    {
      image: '/images/hero-about.jpg',
      alt: 'Executive corporate boardroom overlooking the Abu Dhabi skyline at golden hour',
      badge: '16+ Years of Strategic HR Advisory',
      label: 'Advisory',
    },
    {
      image: '/images/hero-leadership.jpg',
      alt: 'Modern corporate headquarters lobby and glass atrium in Abu Dhabi at dusk',
      badge: 'UAE • Nepal • India Operations',
      label: 'Leadership',
    },
    {
      image: '/images/hero-contact.jpg',
      alt: 'Commercial boulevard lined with modern glass office towers in Abu Dhabi',
      badge: 'Electra Street, Abu Dhabi HQ',
      label: 'Contact',
    },
  ];
}

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    setValue(0);
    const totalSteps = Math.max(target, 1);
    const duration = 1800;
    const stepMs = Math.max(Math.floor(duration / totalSteps), 45);
    let current = 0;

    const timer = window.setInterval(() => {
      current += 1;
      if (current >= target) {
        setValue(target);
        window.clearInterval(timer);
      } else {
        setValue(current);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [target]);

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function HomePage() {
  const {
    siteInfo: SITE_INFO,
    services: SERVICES,
    clients: CLIENTS,
    leadership,
    whyChoosePoints: WHY_CHOOSE_POINTS,
    engagementModels: ENGAGEMENT_MODELS,
    faqs: FAQS,
  } = useSiteData();
  const HERO_SLIDES = getHeroSlides(SITE_INFO.badge);
  const chairman = leadership[0];

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const featuredServices = SERVICES.slice(0, 3);
  const otherServices = SERVICES.slice(3);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [activeSlide, HERO_SLIDES.length]);

  const goPrev = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <div className="bg-white">
      <PageSEO
        title="HR Consultancy in Abu Dhabi & Manpower Recruitment UAE"
        description="SAI Stone Consultancy is a trusted recruitment agency in Abu Dhabi providing manpower recruitment, executive search, overseas recruitment, and staffing solutions across the UAE and MENA region."
        keywords="HR Consultancy in Abu Dhabi, Recruitment Agency in Abu Dhabi, Manpower Recruitment UAE, Staffing Solutions UAE, Overseas Recruitment Agency"
        image="/images/hero-abu-dhabi.jpg"
      />
      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-950 pt-24 pb-16 text-white">
        {/* Sliding background images */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.alt}
              className={`absolute inset-0 z-0 h-full w-full object-cover object-center transition-all duration-[1100ms] ease-out ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            />
          );
        })}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-navy-950/80 via-navy-950/40 to-transparent" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-navy-950/65 via-transparent to-navy-950/25" />

        <div className="container-x relative z-20 py-12 lg:py-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/45 bg-navy-950/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-200 shadow-lg backdrop-blur-md transition-all duration-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
              </span>
              <ShieldCheck className="h-3.5 w-3.5 text-gold-300" />
              {HERO_SLIDES[activeSlide].badge}
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(9,26,42,0.85)] sm:text-5xl lg:text-6xl xl:text-[4.1rem]">
              Connecting the Right Talent with the{' '}
              <span className="italic text-gold-300">Right Opportunities.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow-[0_1px_8px_rgba(9,26,42,0.8)] sm:text-lg">
              Your Trusted Partner for Recruitment, Manpower and HR Consultancy Solutions.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link to="/hire-talent" className="btn-gold w-full justify-center sm:w-auto">
                Hire Talent
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/careers" className="btn-outline-light w-full justify-center sm:w-auto">
                Submit Your CV
              </Link>
              <Link
                to="/company-profile?print=1"
                className="btn-outline-light w-full justify-center sm:w-auto"
              >
                <Download className="h-4 w-4" />
                Download Profile
              </Link>
            </div>
          </div>

          {/* Trust Stats Bar + Slide Controls */}
          <div className="mt-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:pr-36">
            <div className="grid max-w-4xl flex-1 grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-navy-950/60 p-3 backdrop-blur-md sm:grid-cols-4 sm:gap-4 sm:p-4">
              <Link
                to="/about"
                className="group rounded-xl p-3 transition hover:bg-white/10"
                title="View our 16+ years story"
              >
                <p className="font-display text-3xl font-semibold text-gold-300 transition group-hover:scale-105 origin-left">
                  <AnimatedNumber target={16} suffix="+" />
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-white/75 group-hover:text-white">
                  Years Experience
                  <ArrowRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 text-gold-300" />
                </p>
              </Link>
              <Link
                to="/clients"
                className="group rounded-xl p-3 transition hover:bg-white/10"
                title="Explore all UAE enterprise clients"
              >
                <p className="font-display text-3xl font-semibold text-white transition group-hover:text-gold-300 group-hover:scale-105 origin-left">
                  <AnimatedNumber target={CLIENTS.length} suffix="+" />
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-white/75 group-hover:text-white">
                  UAE Enterprise Clients
                  <ArrowRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 text-gold-300" />
                </p>
              </Link>
              <Link
                to="/industries"
                className="group rounded-xl p-3 transition hover:bg-white/10"
                title="Explore all industry verticals"
              >
                <p className="font-display text-3xl font-semibold text-white transition group-hover:text-gold-300 group-hover:scale-105 origin-left">
                  <AnimatedNumber target={SERVICES.length} />
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-white/75 group-hover:text-white">
                  Industry Verticals
                  <ArrowRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 text-gold-300" />
                </p>
              </Link>
              <Link
                to="/leadership"
                className="group rounded-xl p-3 transition hover:bg-white/10"
                title="Meet our UAE, Nepal & India leadership"
              >
                <p className="font-display text-2xl font-semibold text-white transition group-hover:text-gold-300 group-hover:scale-105 origin-left sm:text-3xl">
                  <AnimatedNumber target={3} />
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-white/75 group-hover:text-white">
                  Regional Hubs (UAE • NP • IN)
                  <ArrowRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 text-gold-300" />
                </p>
              </Link>
            </div>

            <div className="flex items-center gap-1 self-start rounded-full border border-white/15 bg-navy-950/60 px-2 py-1.5 backdrop-blur-md lg:self-end">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous hero slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                    className="inline-flex h-10 items-center justify-center px-1"
                  >
                    <span
                      className={`relative block h-2 overflow-hidden rounded-full transition-all duration-300 ${
                        idx === activeSlide
                          ? 'w-8 bg-white/25'
                          : 'w-2 bg-white/35 hover:bg-white/65'
                      }`}
                    >
                      {idx === activeSlide && (
                        <span
                          key={activeSlide}
                          className="animate-hero-progress absolute inset-0 rounded-full bg-gold-400"
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next hero slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LEAD-GEN DUAL PATHWAY */}
      <section className="relative z-20 -mt-10 pb-12 pt-4 lg:py-16">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Employer Lead Card */}
            <div className="card-elevated bg-luxury-mesh relative flex flex-col justify-between overflow-hidden border-gold-400/40 bg-navy-950 p-7 text-white shadow-2xl hover:-translate-y-1 sm:p-9">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/20 text-gold-300 ring-1 ring-gold-400/30">
                  <Briefcase className="h-6 w-6" />
                </div>
                <span className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                  For Employers &amp; Companies
                </span>
                <h2 className="mt-1.5 text-2xl font-semibold sm:text-3xl">
                  Request Skilled Manpower
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  Submit job categories, headcount, and mobilization timelines to receive
                  pre-screened candidates across the UAE &amp; MENA region.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/hire-talent" className="btn-gold !px-5 !py-2.5 text-xs sm:text-sm">
                  Hire Talent Form
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#199349] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Desk
                </a>
              </div>
            </div>

            {/* Candidate Lead Card */}
            <div className="card-elevated relative flex flex-col justify-between overflow-hidden bg-white p-7 shadow-xl hover:-translate-y-1 sm:p-9">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy-900 via-gold-500 to-navy-900" />
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-300 shadow-md">
                  <UserCheck className="h-6 w-6" />
                </div>
                <span className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                  For Job Seekers &amp; Students
                </span>
                <h2 className="mt-1.5 text-2xl font-semibold text-navy-900 sm:text-3xl">
                  Register &amp; Upload Your CV
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-navy-700/80">
                  Upload your CV in PDF or DOCX format for UAE &amp; MENA opportunities — or
                  apply for our BHM &amp; DHM hospitality internship program.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/careers" className="btn-navy !px-5 !py-2.5 text-xs sm:text-sm">
                  Submit Your CV
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/internship" className="btn-outline-navy !px-5 !py-2.5 text-xs sm:text-sm">
                  BHM/DHM Internships
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MESSAGE FROM CHAIRMAN */}
      <section className="relative bg-slatebg py-20 lg:py-24">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl bg-navy-950 text-white shadow-xl">
                <div className="flex h-80 w-full items-center justify-center bg-white p-3 sm:h-96">
                  <img
                    src={chairman?.photo || '/images/leadership/indrajit-yadav.jpg'}
                    alt={`${chairman?.name || 'Indrajit Kumar Yadav'} — ${chairman?.role || 'Chairman'}`}
                    className="h-full w-full object-contain object-bottom"
                  />
                </div>

                <div className="relative z-10 p-6 sm:p-8">
                  <div className="mb-5 border-b border-white/15 pb-5">
                    <p className="font-display text-2xl font-semibold text-white">
                      {chairman?.name || 'Indrajit Kumar Yadav'}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                      {chairman?.role || 'Chairman & ZIA Representative'}
                    </p>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
                    Direct Executive Contact
                  </p>
                  <div className="mt-4 space-y-3 text-sm text-white/85">
                    <a
                      href="tel:+971569493770"
                      className="flex items-center gap-3 rounded-xl bg-white/5 px-3.5 py-2.5 transition hover:bg-white/10"
                    >
                      <Phone className="h-4 w-4 text-gold-400" />
                      <span>+971 56 949 3770 (UAE)</span>
                    </a>
                    <a
                      href="tel:+9779822770177"
                      className="flex items-center gap-3 rounded-xl bg-white/5 px-3.5 py-2.5 transition hover:bg-white/10"
                    >
                      <Phone className="h-4 w-4 text-gold-400" />
                      <span>+977 9822770177 (Nepal)</span>
                    </a>
                    <a
                      href="mailto:indrajit@saistoneconsultancy.com"
                      className="flex items-center gap-3 rounded-xl bg-white/5 px-3.5 py-2.5 transition hover:bg-white/10"
                    >
                      <Mail className="h-4 w-4 text-gold-400" />
                      <span className="truncate">indrajit@saistoneconsultancy.com</span>
                    </a>
                  </div>

                  <a
                    href={SITE_INFO.chairmanLinkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold-400/40 bg-gold-500/15 px-4 py-2.5 text-sm font-semibold text-gold-200 transition hover:bg-gold-500 hover:text-navy-950"
                  >
                    <Linkedin className="h-4 w-4" />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="eyebrow">Message From Chairman</span>
              <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl lg:text-[2.6rem]">
                A Legacy of Excellence &amp; Integrity
              </h2>
              <blockquote className="mt-6 border-l-2 border-gold-500 pl-6 font-display text-xl italic leading-relaxed text-navy-900/90 sm:text-2xl">
                “Welcome to SAI STONE HR Consultancy. We built this firm on a foundation of
                integrity, professionalism, and a relentless commitment to bridging the gap
                between talent and opportunity. Our journey has been defined by the success of
                the businesses we support and the careers we elevate.”
              </blockquote>
              <p className="mt-5 text-base leading-relaxed text-navy-700/85">
                We look forward to continuing this legacy and building lasting strategic
                partnerships across the UAE, Nepal, India, and the wider MENA region.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/about" className="btn-navy">
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/leadership" className="btn-outline-navy">
                  Meet Leadership Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">What We Do</span>
              <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl lg:text-5xl">
                Comprehensive Industry Solutions
              </h2>
              <p className="mt-4 text-base text-navy-700/80 sm:text-lg">
                We supply skilled, semi-skilled, and professional manpower across seven specialized
                sectors to power your organization’s growth.
              </p>
            </div>
            <Link to="/services" className="btn-outline-navy shrink-0 self-start md:self-auto">
              Explore All 7 Sectors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Featured 3 Sectors with bespoke editorial photography */}
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {featuredServices.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="group card-elevated flex flex-col overflow-hidden hover:-translate-y-1 hover:border-gold-400/60 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden bg-navy-900">
                  <img
                    src={service.image}
                    alt={`${service.shortTitle} workforce in the UAE`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-navy-900 shadow-md">
                    <SectorIcon name={service.icon} className="h-5 w-5 text-gold-600" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold text-navy-900 group-hover:text-navy-700">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-700/80">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 transition group-hover:gap-2.5">
                    View roles &amp; details
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Remaining 4 Sectors compact grid */}
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="group card-elevated flex flex-col p-6 hover:-translate-y-0.5 hover:border-gold-400/60 hover:bg-gold-50/30"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900/5 text-navy-900 transition group-hover:bg-navy-900 group-hover:text-gold-300">
                  <SectorIcon name={service.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy-900">
                  {service.shortTitle}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-700/75">
                  {service.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gold-600">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US + INTERNSHIP SPOTLIGHT */}
      <section className="bg-navy-950 py-20 text-white lg:py-28">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="eyebrow-light">Why Choose SAI STONE</span>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                A Trusted Partner in Human Resources
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/75">
                With deep expertise spanning government and private sectors, we deliver flexible,
                strategic workforce solutions that align with your business priorities and
                long-term growth goals.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {WHY_CHOOSE_POINTS.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-gold-400/40"
                  >
                    <CheckCircle2 className="h-5 w-5 text-gold-400" />
                    <h3 className="mt-3 font-sans text-sm font-semibold text-white">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/65">{point.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-navy-900 to-navy-800 p-8 sm:p-10">
                <div className="inline-flex items-center gap-2 rounded-full bg-gold-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  International Program
                </div>
                <h3 className="mt-4 text-3xl font-semibold text-white">
                  Bridging Nepal to Gulf Hospitality
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  Our specialized <strong className="text-white">BHM &amp; DHM Internship &amp; Placement</strong>{' '}
                  program connects trained hospitality management students from Nepal directly with
                  premier star properties across the Gulf region.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-navy-950/60 p-4 text-center">
                  <div>
                    <Globe2 className="mx-auto h-5 w-5 text-gold-400" />
                    <p className="mt-2 text-xs font-semibold text-white">Global Network</p>
                  </div>
                  <div>
                    <Award className="mx-auto h-5 w-5 text-gold-400" />
                    <p className="mt-2 text-xs font-semibold text-white">Skill Application</p>
                  </div>
                  <div>
                    <Sparkles className="mx-auto h-5 w-5 text-gold-400" />
                    <p className="mt-2 text-xs font-semibold text-white">Career Growth</p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/internship" className="btn-gold">
                    Explore Internship Program
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ESTEEMED CLIENTS MARQUEE */}
      <section className="overflow-hidden border-b border-navy-900/10 bg-slatebg py-20">
        <div className="container-x text-center">
          <span className="eyebrow justify-center">Trusted By Industry Leaders</span>
          <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
            Our Esteemed Clients
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-navy-700/80 sm:text-base">
            Proudly partnering with 17+ leading contracting, engineering, security, retail, and
            industrial organizations across the UAE.
          </p>
        </div>

        <div className="marquee-wrapper relative mt-12 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-slatebg to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-slatebg to-transparent" />

          <div className="marquee-track flex w-max animate-marquee gap-5 px-4">
            {[...CLIENTS, ...CLIENTS].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="group flex w-[270px] flex-col justify-between rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm transition hover:border-gold-400/60 hover:shadow-md"
              >
                <div className="flex h-20 items-center justify-center rounded-xl bg-white px-3 py-2">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className="max-h-14 w-auto max-w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 border-t border-navy-900/5 pt-3">
                  <p className="truncate font-display text-sm font-semibold text-navy-900">
                    {client.name}
                  </p>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-navy-600/80">
                    <span className="truncate pr-2">{client.sector}</span>
                    <span className="shrink-0 font-semibold text-gold-600">{client.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="container-x mt-10 text-center">
          <Link to="/clients" className="btn-outline-navy">
            View All 17 Clients &amp; Joint Venture
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* RECRUITMENT PROCESS */}
      <section className="bg-grid-subtle border-b border-navy-900/10 bg-white py-20 lg:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">How We Work</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl lg:text-5xl">
              Our 4-Step Recruitment Process
            </h2>
            <p className="mt-3 text-sm text-navy-700/80 sm:text-base">
              A transparent, end-to-end hiring workflow designed for speed, quality, and full
              regulatory compliance.
            </p>
          </div>

          <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute inset-x-10 top-8 hidden h-px bg-gradient-to-r from-gold-300/20 via-gold-400 to-gold-300/20 lg:block" />
            {RECRUITMENT_STEPS.map((item) => (
              <div
                key={item.step}
                className="group relative rounded-3xl border border-navy-900/10 bg-white/95 p-7 shadow-[0_8px_28px_-14px_rgba(9,26,42,0.14)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/70 hover:shadow-[0_20px_42px_-16px_rgba(9,26,42,0.22)]"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 font-display text-2xl font-semibold text-gold-300 shadow-md ring-4 ring-white transition group-hover:bg-gold-500 group-hover:text-navy-950">
                  {item.step}
                </div>
                <h3 className="mt-5 font-sans text-base font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="border-b border-navy-900/10 bg-slatebg py-20 lg:py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Engagement Models</span>
              <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl lg:text-5xl">
                Flexible Hiring Built Around Your Timeline
              </h2>
              <p className="mt-3 text-sm text-navy-700/80 sm:text-base">
                Whether you need a permanent specialist or a full project crew mobilized quickly,
                we tailor the engagement to your operational goals.
              </p>
            </div>
            <Link to="/contact?tab=employer" className="btn-navy shrink-0 self-start md:self-auto">
              Request a Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.title}
                className="group card-elevated relative flex flex-col overflow-hidden p-7 hover:-translate-y-1 hover:border-gold-400/70"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy-900 via-gold-500 to-navy-900 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="w-fit rounded-full bg-gold-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-700 ring-1 ring-gold-200/70">
                  {model.badge}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy-900">{model.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy-700/80">{model.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 lg:py-24">
        <div className="container-x max-w-4xl">
          <div className="text-center">
            <span className="eyebrow justify-center">Common Questions</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-sans text-base font-semibold text-navy-900">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-gold-600 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-navy-900/5 px-6 pb-5 pt-4 text-sm leading-relaxed text-navy-700/85">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="pb-20 lg:pb-24">
        <div className="container-x">
          <div className="bg-luxury-mesh hero-grain relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-16 text-center text-white shadow-2xl ring-1 ring-white/10 sm:px-12 sm:py-20 lg:px-20">
            <div className="pointer-events-none absolute -left-16 -top-16 h-60 w-60 rounded-full bg-gold-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-60 w-60 rounded-full bg-gold-500/15 blur-3xl" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="eyebrow-light justify-center">Partner With Us</span>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">
                Ready to Transform Your Workforce?
              </h2>
              <p className="mt-4 text-base text-white/75">
                Partner with SAI STONE today and experience excellence in HR consultancy,
                cross-border recruitment, and hospitality talent placement.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link to="/contact" className="btn-gold">
                  Partner With Us Today
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/company-profile"
                  className="btn-outline-light"
                >
                  <Download className="h-4 w-4" />
                  Company Profile (8 Pages)
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
