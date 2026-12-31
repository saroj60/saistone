import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';

export interface LandingPageConfig {
  path: string;
  seoTitle: string;
  seoDescription: string;
  serviceType: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroAlt: string;
  introHeading: string;
  introParagraphs: string[];
  capabilities: { title: string; desc: string }[];
  idealFor: string[];
  ctaHeading: string;
  ctaText: string;
}

export const LANDING_PAGES: Record<string, LandingPageConfig> = {
  'recruitment-agency-dubai': {
    path: '/recruitment-agency-dubai',
    seoTitle: 'Recruitment Agency Serving Dubai Employers | UAE Staffing',
    seoDescription:
      'Partner with SAI Stone Consultancy — an authorized UAE recruitment agency headquartered in Abu Dhabi supplying vetted manpower and specialist staff to companies across Dubai.',
    serviceType: 'Recruitment Agency Dubai',
    eyebrow: 'Serving Dubai & UAE Employers',
    heroTitle: 'Recruitment Agency for Dubai Companies',
    heroSubtitle:
      'Helping Dubai contractors, hotels, healthcare operators, security firms, and retail groups hire dependable, pre-screened talent from Nepal, India, and across the UAE.',
    heroImage: '/images/hero-clients.jpg',
    heroAlt: 'Business executives partnering inside a modern UAE glass corporate atrium',
    introHeading: 'Dependable Hiring Partner for Growing Dubai Businesses',
    introParagraphs: [
      'Operating from our Abu Dhabi headquarters, SAI Stone HR Consultancy actively supports employer companies in Dubai—including security and contracting organizations such as Supernova General Security Services—with timely, cost-effective staffing.',
      'We connect Dubai recruiters and HR teams with vetted skilled, semi-skilled, and general workforce across Construction, Hospitality & Catering, Healthcare, Hospital Maintenance, Security Properties Management, Supermarket Staffing, and Agriculture.',
    ],
    capabilities: [
      {
        title: 'Direct Dubai Support',
        desc: 'Dedicated consultation via phone, email, or WhatsApp to match candidate shortlists with Dubai project timelines.',
      },
      {
        title: 'Cross-Border Pipelines',
        desc: 'Coordinated overseas sourcing from Nepal (ZIA International Services Pvt. Ltd) and India with document readiness checks.',
      },
      {
        title: 'Flexible Staffing Terms',
        desc: 'Support for permanent hires, long-term assignments, project crews, and urgent replacement needs.',
      },
    ],
    idealFor: [
      'Dubai construction, fit-out & MEP contracting companies',
      'Dubai hotels, cafés, restaurants & catering operators',
      'Security & property management firms operating across Dubai',
      'Supermarkets, clinics & facility maintenance teams',
    ],
    ctaHeading: 'Hiring for a Project or Team in Dubai?',
    ctaText: 'Share your job positions and headcount to receive a tailored recruitment proposal.',
  },
  'manpower-supply-dubai': {
    path: '/manpower-supply-dubai',
    seoTitle: 'Manpower Recruitment & Supply for Dubai | SAI Stone',
    seoDescription:
      'Reliable manpower recruitment for Dubai companies supplying skilled trades, engineers, electricians, nurses, hospitality staff, security guards, and general helpers.',
    serviceType: 'Manpower Supply Dubai',
    eyebrow: 'Dubai Employer Solutions',
    heroTitle: 'Manpower Supply & Recruitment for Dubai',
    heroSubtitle:
      'Fast, transparent manpower sourcing for Dubai employers needing trade-tested workers, hospitality teams, healthcare staff, and vetted security personnel.',
    heroImage: '/images/sector-construction.jpg',
    heroAlt: 'Civil engineers reviewing construction project plans in the UAE',
    introHeading: 'End-to-End Workforce Mobilization Across Dubai & UAE',
    introParagraphs: [
      'Whether you are launching a new commercial build in Dubai, staffing a five-star hotel opening, or scaling a security or retail team, our 4-step recruitment workflow keeps screening, documentation, and mobilization transparent.',
      'We focus strictly on the seven sectors we know deeply—giving Dubai HR directors and project managers dependable people without agency guesswork.',
    ],
    capabilities: [
      {
        title: 'Skilled & General Trades',
        desc: 'Engineers, foremen, electricians, plumbers, masons, carpenters, heavy drivers, and general helpers.',
      },
      {
        title: 'Security & Hospitality Ready',
        desc: 'Vetted security guards, ex-military personnel, F&B managers, chefs, baristas, and housekeeping teams.',
      },
      {
        title: 'Transparent Documentation',
        desc: 'Clear employer demand letter and candidate passport checklists to prevent mobilization delays.',
      },
    ],
    idealFor: [
      'Dubai HR managers seeking an authorized UAE recruitment partner',
      'Contractors needing multi-trade crews on strict deadlines',
      'Hospitality brands hiring chefs, baristas & BHM/DHM interns',
      'Commercial properties needing vetted security staff',
    ],
    ctaHeading: 'Request Manpower for Your Dubai Operations',
    ctaText: 'Connect directly with our recruitment desk for immediate shortlisting support.',
  },
  'hr-consultancy-abu-dhabi': {
    path: '/hr-consultancy-abu-dhabi',
    seoTitle: 'HR Consultancy in Abu Dhabi, UAE',
    seoDescription:
      'Strategic HR consultancy in Abu Dhabi helping government and private sector organizations align workforce planning, hiring, and implementation with business priorities.',
    serviceType: 'HR Consultancy',
    eyebrow: 'Abu Dhabi Headquarters',
    heroTitle: 'HR Consultancy in Abu Dhabi',
    heroSubtitle:
      'Practical, relationship-driven human resource consulting for private and government sector organizations operating across Abu Dhabi and the wider MENA region.',
    heroImage: '/images/hero-about.jpg',
    heroAlt: 'Executive corporate boardroom overlooking the Abu Dhabi skyline',
    introHeading: 'Strategic People Advisory Built on 16+ Years of Experience',
    introParagraphs: [
      'Located on Electra Street in Abu Dhabi, SAI Stone HR Consultancy L.L.C - S.P.C partners closely with employers to understand operational goals, company culture, and staffing timelines before recommending solutions.',
      'Whether you are scaling a new project team or improving day-to-day workforce continuity, our consultants support you from requirement definition through candidate onboarding.',
    ],
    capabilities: [
      {
        title: 'Workforce Planning',
        desc: 'Right-size staffing for short-term, long-term, project-based, or ad hoc operational needs.',
      },
      {
        title: 'Culture & Role Alignment',
        desc: 'Candidates evaluated not only on trade skills, but on communication, reliability, and fit.',
      },
      {
        title: 'Recruitment Implementation',
        desc: 'Hands-on coordination from sourcing and interviews through documentation and deployment.',
      },
    ],
    idealFor: [
      'Contracting & MEP companies expanding teams in Abu Dhabi',
      'Healthcare clinics & hospitals requiring qualified nurses and support staff',
      'Hotels, catering groups & retail operators needing dependable guest-facing staff',
      'Property management & security firms requiring vetted personnel',
    ],
    ctaHeading: 'Speak With Our Abu Dhabi HR Team',
    ctaText:
      'Share your hiring timeline and our consultants will prepare a tailored workforce plan.',
  },
  'recruitment-agency-abu-dhabi': {
    path: '/recruitment-agency-abu-dhabi',
    seoTitle: 'Recruitment Agency in Abu Dhabi | Authorized Staffing',
    seoDescription:
      'Authorized recruitment agency in Abu Dhabi supplying vetted skilled, semi-skilled, and general manpower across Construction, Hospitality, Healthcare, Security, and Retail.',
    serviceType: 'Recruitment Agency',
    eyebrow: 'Authorized Recruiting Agency',
    heroTitle: 'Recruitment Agency in Abu Dhabi',
    heroSubtitle:
      'Trusted by 17+ leading UAE organizations to source, screen, and deploy dependable talent efficiently and cost-effectively.',
    heroImage: '/images/hero-clients.jpg',
    heroAlt: 'Corporate executives shaking hands in a sunlit UAE glass atrium',
    introHeading: 'Reliable Hiring Across Seven Core Industry Verticals',
    introParagraphs: [
      'Finding trustworthy, job-ready people quickly is essential to keeping projects and daily operations on schedule. SAI Stone Consultancy combines local Abu Dhabi presence with active sourcing networks in Nepal and India.',
      'We focus strictly on the sectors we know well—Construction, Hospitality & Catering, Medical Professionals, Hospital Maintenance, Security Properties Management, Supermarket Staffing, and Plantation & Agriculture.',
    ],
    capabilities: [
      {
        title: 'End-to-End Screening',
        desc: 'Structured interviews, credential checks, and trade verification before profiles reach your desk.',
      },
      {
        title: 'Fast Shortlisting',
        desc: 'Responsive sourcing cycles tailored for urgent project mobilizations and ongoing replacements.',
      },
      {
        title: 'Transparent Communication',
        desc: 'Direct coordination via our Abu Dhabi office, email, or WhatsApp at every step.',
      },
    ],
    idealFor: [
      'Civil construction & general contracting projects',
      'Facility maintenance & ambulance/hospital support operations',
      'Supermarkets & high-volume hypermarket retail teams',
      'Commercial & residential security management',
    ],
    ctaHeading: 'Ready to Fill Open Roles?',
    ctaText: 'Send your required positions and headcount to receive shortlisted profiles.',
  },
  'manpower-recruitment-uae': {
    path: '/manpower-recruitment-uae',
    seoTitle: 'Manpower Recruitment UAE | Skilled & General Workforce',
    seoDescription:
      'Dependable manpower recruitment across the UAE supplying skilled trades, technicians, engineers, healthcare staff, hospitality teams, security guards, and general helpers.',
    serviceType: 'Manpower Recruitment',
    eyebrow: 'UAE Workforce Supply',
    heroTitle: 'Manpower Recruitment Across the UAE',
    heroSubtitle:
      'Supplying skilled, semi-skilled, and general workforce to leading contractors, hotels, healthcare facilities, and retail enterprises across Abu Dhabi, Dubai, and Al Ain.',
    heroImage: '/images/sector-construction.jpg',
    heroAlt: 'Civil engineers reviewing architectural plans on a UAE high-rise project',
    introHeading: 'Built for Real Project Demands',
    introParagraphs: [
      'From engineers, foremen, electricians, plumbers, masons, and carpenters to general helpers, drivers, security guards, and cashiers, our manpower recruitment process emphasizes practical readiness and timely mobilization.',
      'Our UAE client portfolio includes respected contracting, MEP, security, and industrial names such as Trojan Construction Group, Bin Hermal Group, AROMA International, PECO MEP Contracting, Belhasa Group, and Exeed Industries.',
    ],
    capabilities: [
      {
        title: 'Skilled & Semi-Skilled Trades',
        desc: 'Trade-relevant screening for technical, construction, MEP, and maintenance positions.',
      },
      {
        title: 'Flexible Headcount Scaling',
        desc: 'Support for small specialist requests as well as multi-trade project mobilizations.',
      },
      {
        title: 'Document Readiness',
        desc: 'Clear employer and candidate checklists to minimize delays during visa processing.',
      },
    ],
    idealFor: [
      'Large-scale civil construction & infrastructure contractors',
      'MEP engineering & facility maintenance teams',
      'Industrial manufacturing & automotive service centers',
      'Multi-site hospitality & catering operations',
    ],
    ctaHeading: 'Request a UAE Manpower Proposal',
    ctaText: 'Tell us the trades, headcount, and target start date for your next project.',
  },
  'overseas-recruitment-agency': {
    path: '/overseas-recruitment-agency',
    seoTitle: 'Overseas Recruitment Agency | Nepal & India to UAE',
    seoDescription:
      'Cross-border overseas recruitment agency connecting vetted talent from Nepal (via ZIA International Services Pvt. Ltd) and India to employers across the UAE and MENA region.',
    serviceType: 'Overseas Recruitment',
    eyebrow: 'Cross-Border Talent Bridge',
    heroTitle: 'Overseas Recruitment Agency',
    heroSubtitle:
      'Sourcing, screening, and deploying motivated talent from Nepal and India to meet the workforce needs of employers across the UAE and MENA region.',
    heroImage: '/images/hero-contact.jpg',
    heroAlt: 'Modern commercial boulevard with glass office towers in Abu Dhabi',
    introHeading: 'Coordinated Nepal & India Sourcing Hubs',
    introParagraphs: [
      'Through our joint venture with ZIA International Services Pvt. Ltd in Kathmandu, Nepal, and dedicated regional leadership in India, SAI Stone Consultancy manages overseas recruitment with direct on-the-ground oversight.',
      'Employers benefit from clear documentation workflows, pre-departure candidate preparation, and coordinated communication across Abu Dhabi, Kathmandu, and India.',
    ],
    capabilities: [
      {
        title: 'Nepal Joint Venture',
        desc: 'Direct sourcing and hospitality internship pipeline via ZIA International Services Pvt. Ltd, Kathmandu.',
      },
      {
        title: 'India Recruitment Desk',
        desc: 'Regional coordination for technical, construction, healthcare, and hospitality staffing.',
      },
      {
        title: 'Pre-Departure Readiness',
        desc: 'Passport verification, credential checks, and role expectations aligned before travel.',
      },
    ],
    idealFor: [
      'UAE employers seeking reliable overseas manpower pipelines',
      'Hotel groups recruiting trained Nepali BHM & DHM interns',
      'Healthcare facilities hiring diploma and general nurses',
      'Contractors launching multi-phase projects across MENA',
    ],
    ctaHeading: 'Start Overseas Sourcing With Us',
    ctaText: 'Submit your demand requirements and connect directly with our Abu Dhabi and Nepal desks.',
  },
  'hospitality-recruitment-uae': {
    path: '/hospitality-recruitment-uae',
    seoTitle: 'Hospitality Recruitment UAE & BHM/DHM Internships',
    seoDescription:
      'Specialized hospitality recruitment in the UAE for F&B managers, chefs, baristas, waiters, and housekeeping, plus BHM & DHM student internship placements from Nepal.',
    serviceType: 'Hospitality Recruitment',
    eyebrow: 'Hotel & Tourism Staffing',
    heroTitle: 'Hospitality Recruitment & Internships in the UAE',
    heroSubtitle:
      'Supplying guest-focused hotel, restaurant, and catering staff—plus structured BHM & DHM student internships bridging Nepal to Gulf star properties.',
    heroImage: '/images/sector-hospitality.jpg',
    heroAlt: 'Luxury five-star Abu Dhabi hotel hospitality staff in tailored uniforms',
    introHeading: 'Elevating Guest Experience With Trained Talent',
    introParagraphs: [
      'From F&B Managers, Cooks & Chefs, and Professional Baristas to Waiters, Waitresses, Cleaners, Housekeeping, and Kitchen Helpers, we match hospitality brands with service-minded staff who understand star-property expectations.',
      'Our BHM & DHM Internship Program places hospitality students (minimum 5–6 semesters completed) into real-world Gulf hotel operations—creating mutual value for students, institutions, and hotel groups.',
    ],
    capabilities: [
      {
        title: 'Hotel & Catering Staffing',
        desc: 'Front-of-house, culinary, barista, and housekeeping teams vetted for service attitude.',
      },
      {
        title: 'BHM & DHM Internship Pipeline',
        desc: 'Direct coordination with hospitality colleges in Nepal for motivated, academically trained interns.',
      },
      {
        title: 'Long-Term Talent Evaluation',
        desc: 'Hotels can evaluate high-performing interns for future permanent team roles.',
      },
    ],
    idealFor: [
      'Five-star hotels, resorts & luxury hospitality groups',
      'Cafés, restaurants & large-scale catering operators',
      'Hospitality management colleges seeking Gulf placements',
      'BHM & DHM students completing 5–6 semesters',
    ],
    ctaHeading: 'Hire Hospitality Staff or Apply as an Intern',
    ctaText: 'Connect with our hospitality desk for hotel staffing or upcoming BHM/DHM intakes.',
  },
};

export function ServiceLandingPage({ slug }: { slug: keyof typeof LANDING_PAGES }) {
  const config = LANDING_PAGES[slug];
  const { siteInfo, clients } = useSiteData();
  const featuredClients = clients.filter((c) => c.featured).slice(0, 4);

  return (
    <div className="bg-white">
      <PageSEO
        title={config.seoTitle}
        description={config.seoDescription}
        image={config.heroImage}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: config.heroTitle, path: config.path },
        ]}
        serviceSchema={{
          name: config.heroTitle,
          description: config.seoDescription,
          serviceType: config.serviceType,
        }}
      />

      <PageHero
        eyebrow={config.eyebrow}
        title={config.heroTitle}
        subtitle={config.heroSubtitle}
        backgroundImage={config.heroImage}
        backgroundAlt={config.heroAlt}
      />

      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-semibold text-navy-900 sm:text-4xl">
                {config.introHeading}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-navy-700/85">
                {config.introParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {config.capabilities.map((cap) => (
                  <div key={cap.title} className="rounded-2xl border border-navy-900/10 bg-slatebg p-5">
                    <ShieldCheck className="h-5 w-5 text-gold-600" />
                    <h3 className="mt-3 font-sans text-sm font-semibold text-navy-900">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-navy-700/80">{cap.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-navy-950 p-7 text-white shadow-xl">
                <h3 className="font-display text-2xl font-semibold">Ideal For</h3>
                <ul className="mt-5 space-y-3">
                  {config.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3">
                  <Link to="/hire-talent" className="btn-gold w-full justify-center">
                    Hire Talent
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={siteInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1fa855] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#199349]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Recruitment Desk
                  </a>
                </div>
              </div>

              <div className="card-elevated p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                  Explore Related Pages
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link to="/services" className="rounded-full bg-slatebg px-3.5 py-1.5 text-xs font-semibold text-navy-800 hover:bg-gold-50">
                    All Services
                  </Link>
                  <Link to="/industries" className="rounded-full bg-slatebg px-3.5 py-1.5 text-xs font-semibold text-navy-800 hover:bg-gold-50">
                    Industries
                  </Link>
                  <Link to="/careers" className="rounded-full bg-slatebg px-3.5 py-1.5 text-xs font-semibold text-navy-800 hover:bg-gold-50">
                    Submit CV
                  </Link>
                  <Link to="/clients" className="rounded-full bg-slatebg px-3.5 py-1.5 text-xs font-semibold text-navy-800 hover:bg-gold-50">
                    Our Clients
                  </Link>
                  <Link to="/internship" className="rounded-full bg-slatebg px-3.5 py-1.5 text-xs font-semibold text-navy-800 hover:bg-gold-50">
                    BHM/DHM Internships
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Trusted Partners Strip */}
      <section className="border-y border-navy-900/10 bg-slatebg py-14">
        <div className="container-x">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-500">
            Trusted By Leading UAE Organizations
          </p>
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {featuredClients.map((client) => (
              <div
                key={client.name}
                className="flex h-24 items-center justify-center rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  loading="lazy"
                  className="max-h-14 w-auto max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16">
        <div className="container-x">
          <div className="rounded-3xl bg-navy-900 px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-3xl font-semibold sm:text-4xl">{config.ctaHeading}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/75 sm:text-base">
              {config.ctaText}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/hire-talent" className="btn-gold">
                Submit Employer Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/careers" className="btn-outline-light">
                Submit Your CV
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
