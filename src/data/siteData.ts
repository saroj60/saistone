export interface ServiceSector {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  icon:
    | 'HardHat'
    | 'Wrench'
    | 'Stethoscope'
    | 'Sprout'
    | 'ShoppingCart'
    | 'UtensilsCrossed'
    | 'ShieldCheck';
  roles: string[];
  image?: string;
  highlights: string[];
}

export interface ClientCompany {
  name: string;
  location: string;
  sector: string;
  logo: string;
  featured?: boolean;
}

export const ZIA_PARTNER = {
  name: 'ZIA International Services Pvt. Ltd',
  location: 'Kathmandu, Nepal',
  logo: '/images/clients/zia-logo.png',
};

export interface LeaderMember {
  name: string;
  role: string;
  region: string;
  bio: string;
  initials: string;
  photo?: string;
  linkedin?: string;
  email?: string;
  phone?: string;
  accent?: boolean;
}

export const SITE_INFO = {
  brandName: 'SAI STONE',
  subtitle: 'Human Resources Consultancy',
  legalName: 'SAI Stone HR Consultancy L.L.C - S.P.C',
  tagline: "Transforming today's challenges into tomorrow's success.",
  badge: 'Authorized Recruiting Agency in Abu Dhabi',
  address: 'Electra Street, Abu Dhabi, UAE',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=24.488549,54.379904&z=16&output=embed',
  googleMapsUrl: 'https://maps.app.goo.gl/5dm774hySDGQ1uVE8',
  brochureUrl: 'https://saistoneconsultancy.com/company-profile.pdf',
  phones: [
    { label: 'UAE Primary', value: '+971 56 949 3770', href: 'tel:+971569493770' },
    { label: 'UAE Office', value: '+971 56 190 0769', href: 'tel:+971561900769' },
    { label: 'Nepal Desk', value: '+977 9822770177', href: 'tel:+9779822770177' },
  ],
  whatsappUrl:
    'https://wa.me/971569493770?text=Hello%20SAI%20STONE%20HR%20Consultancy%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.',
  emails: [
    {
      label: 'General Inquiries',
      value: 'info@saistoneconsultancy.com',
      href: 'mailto:info@saistoneconsultancy.com',
    },
    {
      label: 'Chairman Direct',
      value: 'indrajit@saistoneconsultancy.com',
      href: 'mailto:indrajit@saistoneconsultancy.com',
    },
    {
      label: 'Alternate Desk',
      value: 'saistoneconsultancy@gmail.com',
      href: 'mailto:saistoneconsultancy@gmail.com',
    },
  ],
  chairmanLinkedIn: 'https://www.linkedin.com/in/indrajit-y-86599a45/',
  officeHours: 'Monday – Saturday: 9:00 AM – 6:00 PM (GST)',
};

export const SERVICES: ServiceSector[] = [
  {
    id: 'construction',
    title: 'Construction Field',
    shortTitle: 'Construction Recruitment',
    summary: 'Skilled & unskilled labor, engineers, and foremen.',
    description:
      'Comprehensive manpower solutions for large-scale construction, civil infrastructure, and MEP engineering projects across the UAE and MENA region.',
    icon: 'HardHat',
    image: '/images/sector-construction.jpg',
    roles: [
      'Skilled & Semi-skilled Labor',
      'Unskilled Labor',
      'Engineers & Foremen',
      'Electricians & Plumbers',
      'Heavy Vehicle Drivers',
      'Masons & Carpenters',
      'General Helpers',
    ],
    highlights: [
      'Trade-tested candidates',
      'Rapid project mobilization',
      'Short & long-term deployment',
    ],
  },
  {
    id: 'hospitality',
    title: 'Hospitality / Hotel & Catering',
    shortTitle: 'Hospitality & Catering',
    summary: 'Expert F&B managers, baristas, chefs, and hotel staff.',
    description:
      'Elite hospitality professionals trained to deliver exceptional five-star guest experiences across hotels, resorts, restaurants, and catering groups.',
    icon: 'UtensilsCrossed',
    image: '/images/sector-hospitality.jpg',
    roles: [
      'F&B Managers',
      'Cooks & Chefs',
      'Professional Baristas',
      'Waiters & Waitresses',
      'Cleaners & Housekeeping',
      'Kitchen Helpers',
    ],
    highlights: [
      'Star-property ready talent',
      'Multilingual guest-facing teams',
      'BHM & DHM internship pipeline',
    ],
  },
  {
    id: 'medical',
    title: 'Medical Professionals',
    shortTitle: 'Medical Professionals',
    summary: 'Qualified nurses, technicians, and healthcare staff.',
    description:
      'Carefully vetted, highly qualified healthcare professionals dedicated to maintaining the highest standards of patient care in hospitals and clinics.',
    icon: 'Stethoscope',
    image: '/images/sector-healthcare.jpg',
    roles: ['General Nurses', 'Diploma Nurses', 'Midwifery Professionals'],
    highlights: [
      'Credential & license verification',
      'Patient-centered screening',
      'Hospital & clinic placement',
    ],
  },
  {
    id: 'hospital-maintenance',
    title: 'Hospital Maintenance',
    shortTitle: 'Hospital Maintenance',
    summary: 'Specialized electricians, plumbers, and facility technicians.',
    description:
      'Reliable technical and operational support staff ensuring seamless, safe, and uninterrupted operations inside healthcare facilities.',
    icon: 'Wrench',
    roles: [
      'Maintenance Electricians',
      'Plumbers',
      'Specialized Technicians',
      'Ambulance Drivers',
      'Security Guards',
    ],
    highlights: [
      '24/7 facility readiness',
      'Safety-protocol trained',
      'Preventive maintenance focus',
    ],
  },
  {
    id: 'security',
    title: 'Security Properties Management',
    shortTitle: 'Security Services',
    summary: 'Professional security guards and ex-military personnel.',
    description:
      'Disciplined, thoroughly vetted security personnel providing round-the-clock safety, access control, and asset protection for commercial and residential properties.',
    icon: 'ShieldCheck',
    roles: [
      'Professional Security Guards',
      'Ex-military Personnel',
      'Property Patrollers',
    ],
    highlights: [
      'Background-verified personnel',
      'Emergency response discipline',
      'Residential & corporate sites',
    ],
  },
  {
    id: 'supermarket',
    title: 'Supermarket Staffing',
    shortTitle: 'Supermarket Staffing',
    summary: 'Reliable sales executives, cashiers, and storekeepers.',
    description:
      'Customer-focused, dependable retail personnel tailored for high-volume supermarkets, hypermarkets, and commercial retail chains.',
    icon: 'ShoppingCart',
    roles: ['Sales Executives', 'Cashiers', 'Storekeepers', 'Inventory Clerks'],
    highlights: [
      'POS & inventory proficiency',
      'Customer-first demeanor',
      'Peak-season scalability',
    ],
  },
  {
    id: 'agriculture',
    title: 'Plantation & Agriculture',
    shortTitle: 'Plantation & Agriculture',
    summary: 'Dedicated workforce for agricultural and farming operations.',
    description:
      'Hardworking, resilient teams supporting large-scale agricultural, landscaping, plantation, and modern farming initiatives.',
    icon: 'Sprout',
    roles: [
      'Agricultural Helpers',
      'Field Supervisors',
      'Crop Pickers',
      'Packers & Sorters',
    ],
    highlights: [
      'Seasonal & full-time crews',
      'Supervised field teams',
      'High productivity standards',
    ],
  },
];

export const CLIENTS: ClientCompany[] = [
  { name: 'Bin Hermal Group', location: 'Al Ain', sector: 'Conglomerate & Contracting', logo: '/images/clients/bin-hermal.png', featured: true },
  { name: 'Trojan Construction Group', location: 'Abu Dhabi', sector: 'Civil Construction', logo: '/images/clients/trojan.png', featured: true },
  { name: 'AROMA International Building Contracting LLC', location: 'UAE', sector: 'Building Contracting', logo: '/images/clients/aroma.png', featured: true },
  { name: 'PECO MEP Contracting', location: 'UAE', sector: 'MEP Engineering', logo: '/images/clients/peco.png', featured: true },
  { name: 'Belhasa Group', location: 'UAE', sector: 'Diversified Holding', logo: '/images/clients/belhasa.png' },
  { name: 'Supernova General Security Services', location: 'Dubai', sector: 'Security Services', logo: '/images/clients/supernova.png' },
  { name: 'Al Bahiya Trading & Services', location: 'Abu Dhabi', sector: 'Trading & Services', logo: '/images/clients/al-bahiya.png' },
  { name: 'Sunrockers Stars Carpentry & Flooring Contracting LLC', location: 'UAE', sector: 'Fit-out & Carpentry', logo: '/images/clients/sunrockers-stars.jpeg' },
  { name: 'Hydropower Energy & General Construction', location: 'UAE', sector: 'Energy & Infrastructure', logo: '/images/clients/hydropower.png' },
  { name: 'Building Co. BEST L.L.C', location: 'UAE', sector: 'Construction', logo: '/images/clients/building-best-llc.svg' },
  { name: 'PARAGON Employment Services', location: 'UAE', sector: 'Staffing Partner', logo: '/images/clients/paragon.jpg' },
  { name: 'MazaYaad Recruitment', location: 'UAE', sector: 'Recruitment Partner', logo: '/images/clients/mazayaad.png' },
  { name: 'Builtway Construction LLC', location: 'UAE', sector: 'Construction', logo: '/images/clients/builtway.jpeg' },
  { name: 'First Auto Station for Car Washing', location: 'UAE', sector: 'Automotive Services', logo: '/images/clients/carwash.jpg' },
  { name: 'Silver Screen Gen Contracting LLC', location: 'UAE', sector: 'General Contracting', logo: '/images/clients/silverscreen-llc.jpg' },
  { name: 'Leaders Fort Contracting LLC', location: 'UAE', sector: 'Contracting', logo: '/images/clients/leaders-fort.png' },
  { name: 'Exeed Industries', location: 'UAE', sector: 'Industrial Manufacturing', logo: '/images/clients/exeed.webp' },
];

export const LEADERSHIP: LeaderMember[] = [
  {
    name: 'Indrajit Kumar Yadav',
    role: 'Chairman & ZIA Representative',
    region: 'Abu Dhabi, UAE',
    initials: 'IY',
    photo: '/images/leadership/indrajit-yadav.jpg',
    accent: true,
    bio: 'Leads SAI STONE HR Consultancy with over 16 years of experience in strategic human resources, MENA workforce deployment, and cross-border partnerships connecting top talent with enterprise clients.',
    linkedin: 'https://www.linkedin.com/in/indrajit-y-86599a45/',
    email: 'indrajit@saistoneconsultancy.com',
    phone: '+971 56 949 3770',
  },
  {
    name: 'Kamal Kumar Yadav',
    role: 'Managing Director & ZIA Representative Chairman',
    region: 'Kathmandu, Nepal',
    initials: 'KY',
    photo: '/images/leadership/kamal-yadav.jpg',
    bio: 'Oversees Nepal sourcing, institutional hospitality partnerships, and joint-venture operations through ZIA International Services Pvt. Ltd.',
    phone: '+977 9822770177',
  },
  {
    name: 'Ranjit Kumar Yadav',
    role: 'Managing Director',
    region: 'India',
    initials: 'RY',
    photo: '/images/leadership/ranjit-yadav.jpg',
    bio: 'Directs recruitment pipelines, candidate screening, and strategic regional coordination across India for Gulf and MENA client requirements.',
  },
  {
    name: 'Dr. Dev K. Dangol',
    role: 'General Manager',
    region: 'UAE & Operations',
    initials: 'DD',
    photo: '/images/leadership/dev-dangol.jpg',
    bio: 'Drives operational excellence, client relationship management, compliance frameworks, and end-to-end delivery across all industry verticals.',
  },
  {
    name: 'Monika Khadka',
    role: 'Office Manager',
    region: 'Abu Dhabi, UAE',
    initials: 'MK',
    bio: 'Coordinates daily office administration, candidate documentation, client scheduling, and onboarding support at the Abu Dhabi headquarters.',
  },
];

export const INTERNSHIP_BENEFITS = {
  students: [
    'Strengthens international career marketability',
    'Hands-on industrial training at star properties',
    'Global cultural exposure across the Gulf region',
    'Real-world experience at Ground Zero',
    'Apply academic BHM & DHM knowledge directly',
    'Build lifelong networks with hospitality leaders',
  ],
  institutions: [
    'Elevates quality of hospitality program delivery',
    'Significantly improves graduate employability rates',
    'Creates more purposeful, engaged student learning',
    'Brings real-world case studies into classrooms',
    'Builds direct faculty partnerships with global hotels',
  ],
  hotels: [
    'Evaluate candidates before long-term commitment',
    'Access academically trained, motivated hospitality talent',
    'Infuse fresh perspectives and cultural diversity',
    'Direct pipeline to top BHM & DHM graduates from Nepal',
    'Streamlined documentation & placement coordination',
  ],
};

export const WHY_CHOOSE_POINTS = [
  {
    title: 'Government & Private Sector Expertise',
    desc: 'Proven delivery across major public infrastructure entities and leading private conglomerates.',
  },
  {
    title: 'Flexible Workforce Solutions',
    desc: 'Short-term, long-term, project-based, or ad hoc staffing tailored to exact operational timelines.',
  },
  {
    title: 'Strategic HR Advisory',
    desc: 'Solutions aligned with your business culture, compliance requirements, and long-term goals.',
  },
  {
    title: 'End-to-End Recruitment Process',
    desc: 'From sourcing and trade testing to documentation, deployment, and post-placement support.',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    title: 'Permanent Recruitment',
    badge: 'Direct Hire',
    desc: 'Long-term placement of engineers, nurses, F&B managers, security officers, and skilled trades directly onto your payroll with structured credential verification.',
  },
  {
    title: 'Project & Contract Staffing',
    badge: 'Flexible',
    desc: 'Rapid mobilization of skilled, semi-skilled, and general workforce crews for construction, MEP, hospitality openings, and seasonal retail peaks.',
  },
  {
    title: 'Overseas Sourcing (Nepal & India)',
    badge: 'Cross-Border',
    desc: 'End-to-end sourcing, trade testing, interviews, and pre-departure orientation coordinated through our Kathmandu (ZIA International) and India desks.',
  },
  {
    title: 'BHM & DHM Internship Pipeline',
    badge: 'Hospitality',
    desc: 'Direct partnerships connecting academically trained hospitality students from Nepal with star properties across the Gulf region.',
  },
];

export const EMPLOYER_DOCUMENTS = [
  'Copy of valid UAE Trade License',
  'Demand Letter specifying job categories, headcount & salary package',
  'Power of Attorney authorizing recruitment coordination',
  'Standard Employment Contract / offer terms template',
  'Visa quota approval & target mobilization schedule',
];

export const CANDIDATE_DOCUMENTS = [
  'Valid Passport (minimum 6 months remaining validity)',
  'Updated CV / Resume highlighting trade skills & Gulf experience',
  'Educational certificates, trade licenses, or nursing credentials',
  'Experience letters from previous employers (if applicable)',
  'Recent passport-size photograph (white background)',
];

export const INTERNSHIP_DOCUMENTS = [
  'Valid Passport (minimum 6 months validity)',
  'College enrollment & bonafide letter (BHM / DHM)',
  'Academic transcripts confirming 5–6 semesters completed',
  'Updated CV & preferred hotel department (F&B, Front Office, Kitchen, Housekeeping)',
  'Passport-size photograph & medical fitness readiness',
];

export interface HrServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'Users' | 'Search' | 'Globe2' | 'Briefcase' | 'Layers' | 'Headphones';
  points: string[];
}

export const HR_SERVICES: HrServiceItem[] = [
  {
    id: 'manpower-recruitment',
    title: 'Manpower Recruitment',
    description:
      'Timely, cost-effective supply of skilled, semi-skilled, and general workforce tailored to private and government sector requirements across the UAE and MENA region.',
    icon: 'Users',
    points: ['Skilled & semi-skilled trades', 'General workforce crews', 'Bulk mobilization'],
  },
  {
    id: 'executive-search',
    title: 'Executive Search',
    description:
      'Targeted sourcing for specialized and leadership roles including site engineers, foremen, F&B managers, qualified nurses, and technical supervisors.',
    icon: 'Search',
    points: ['Engineers & managers', 'Healthcare specialists', 'Role-culture matching'],
  },
  {
    id: 'overseas-recruitment',
    title: 'Overseas Recruitment',
    description:
      'Cross-border talent sourcing from Nepal (via our joint venture ZIA International Services Pvt. Ltd) and India with structured screening and pre-departure coordination.',
    icon: 'Globe2',
    points: ['Nepal & India sourcing hubs', 'Trade & credential checks', 'Pre-departure briefing'],
  },
  {
    id: 'hr-consultancy',
    title: 'HR Consultancy',
    description:
      'Strategic HR advisory built on over 16 years of experience — aligning workforce planning with your business priorities, culture, and operational goals.',
    icon: 'Briefcase',
    points: ['Strategic workforce advisory', 'Cultural alignment', 'Implementation support'],
  },
  {
    id: 'workforce-solutions',
    title: 'Workforce Solutions',
    description:
      'Flexible deployment options designed to fit your exact timeline — short-term, long-term, project-based, or ad hoc staffing across seven core sectors.',
    icon: 'Layers',
    points: ['Short & long-term assignments', 'Project-based crews', 'Ad hoc staffing support'],
  },
  {
    id: 'recruitment-support',
    title: 'Recruitment Support',
    description:
      'End-to-end administrative coordination including documentation readiness, interview scheduling, BHM/DHM hospitality internship placements, and onboarding follow-through.',
    icon: 'Headphones',
    points: ['Document & visa coordination', 'BHM/DHM internship pipeline', 'Ongoing client support'],
  },
];

export const CORE_VALUES = [
  {
    title: 'Integrity',
    desc: 'Transparent, ethical recruitment practices that respect both client organizations and every candidate we place.',
  },
  {
    title: 'Professionalism',
    desc: 'Disciplined screening, accurate documentation, and dependable service delivery at every stage of hiring.',
  },
  {
    title: 'Flexibility',
    desc: 'Tailored staffing models — short-term, long-term, project-based, or ad hoc — adapted to your exact priorities.',
  },
  {
    title: 'Innovation',
    desc: 'Research-driven sourcing and modern talent pipelines bridging South Asia with the growing MENA market.',
  },
];

export const FAQS = [
  {
    q: 'Which regions do you recruit from and deploy to?',
    a: 'Headquartered on Electra Street in Abu Dhabi, we deploy talent across the UAE and the wider MENA region, sourcing vetted candidates through our operations in Nepal (ZIA International Services Pvt. Ltd) and India.',
  },
  {
    q: 'What types of hiring engagements do you support?',
    a: 'We support short-term, long-term, project-based, and ad hoc workforce assignments for both government and private sector organizations across 7 core industry verticals.',
  },
  {
    q: 'What documents do employers need to initiate overseas recruitment?',
    a: 'Employers typically provide a valid UAE Trade License copy, a Demand Letter detailing job categories and headcount, a Power of Attorney, standard employment contract terms, and target mobilization dates.',
  },
  {
    q: 'Who is eligible for the Hospitality Internship program?',
    a: 'Hospitality Management students pursuing a Diploma (DHM) or Bachelor’s degree (BHM) who have completed at least 5 to 6 semesters are eligible for placement in star properties across the Gulf.',
  },
  {
    q: 'How do you screen and trade-test candidates before deployment?',
    a: 'Every shortlisted candidate undergoes skills evaluation or trade testing, credential and experience verification, language/communication screening, and structured interviews aligned with your job descriptions.',
  },
  {
    q: 'Do you handle both skilled and unskilled manpower?',
    a: 'Yes. We supply everything from engineers, foremen, diploma/general nurses, chefs, and F&B managers to electricians, plumbers, heavy vehicle drivers, security guards, cashiers, and general helpers.',
  },
  {
    q: 'How can job seekers register with SAI STONE HR Consultancy?',
    a: 'Visit our Contact page and select the "Job Seeker & CV" tab to enter your experience, passport status, qualification, and attach your CV—or reach our recruitment desk directly on WhatsApp (+971 56 949 3770).',
  },
  {
    q: 'How quickly can we initiate a manpower request?',
    a: 'Submit your requirements via our Employer / Staffing form or message us on WhatsApp (+971 56 949 3770). Our recruitment team responds promptly to align on candidate profiles, timelines, and mobilization schedules.',
  },
];
