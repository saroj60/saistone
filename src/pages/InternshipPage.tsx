import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building,
  CheckCircle2,
  Globe2,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';

const APPLICATION_STEPS = [
  {
    step: '01',
    title: 'Eligibility Check',
    desc: 'Confirm enrollment in BHM or DHM with at least 5–6 semesters completed.',
  },
  {
    step: '02',
    title: 'Submit Application',
    desc: 'Apply online with your CV, academic transcript, and preferred hotel department.',
  },
  {
    step: '03',
    title: 'Interview & Selection',
    desc: 'Shortlisted students interview with our placement team and Gulf hotel partners.',
  },
  {
    step: '04',
    title: 'Offer & Departure',
    desc: 'Receive placement confirmation, visa coordination, and pre-departure orientation.',
  },
];

type BenefitTab = 'students' | 'institutions' | 'hotels';

export function InternshipPage() {
  const {
    internshipBenefits: INTERNSHIP_BENEFITS,
    internshipDocuments: INTERNSHIP_DOCUMENTS,
  } = useSiteData();
  const [activeTab, setActiveTab] = useState<BenefitTab>('students');

  const tabs: { id: BenefitTab; label: string; icon: typeof GraduationCap }[] = [
    { id: 'students', label: 'For Students', icon: GraduationCap },
    { id: 'institutions', label: 'For Institutions', icon: Award },
    { id: 'hotels', label: 'For Hotels', icon: Building },
  ];

  return (
    <div className="bg-white">
      <PageSEO
        title="BHM & DHM Hospitality Internship & Placement"
        description="International hospitality internship and placement program bridging BHM & DHM students from Nepal to star hotels across the Gulf region."
        keywords="BHM Internship Gulf, DHM Internship UAE, Hospitality Placement Nepal to Dubai, Hotel Internship Abu Dhabi"
        image="/images/sector-hospitality.jpg"
      />
      <PageHero
        eyebrow="BHM & DHM Hospitality Program"
        title="Internship & Placement"
        subtitle="Leading manpower recruitment and student internship/placement management specializing in the Hotel and Tourism industry — bridging Nepal to star properties in the Gulf region."
        backgroundImage="/images/sector-hospitality.jpg"
        backgroundAlt="Luxury five-star Abu Dhabi hotel hospitality team preparing marble lobby"
      />

      {/* Program Overview */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="eyebrow">International Exposure</span>
              <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
                Bridging Nepal to the Gulf Region
              </h2>
              <p className="mt-5 text-base leading-relaxed text-navy-700/85">
                Our dedicated Hospitality Management program places talented students pursuing a{' '}
                <strong>Diploma (DHM)</strong> or <strong>Bachelor’s degree (BHM)</strong> who
                have completed at least <strong>5 to 6 semesters</strong> into premier star
                properties across the Gulf region.
              </p>
              <blockquote className="mt-6 rounded-2xl border-l-4 border-gold-500 bg-gold-50/60 px-6 py-4 font-display text-xl italic text-navy-900">
                “Real-world experience at Ground Zero.”
              </blockquote>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-navy-900/10 bg-slatebg p-4 text-center">
                  <Globe2 className="mx-auto h-6 w-6 text-gold-600" />
                  <p className="mt-2 text-sm font-semibold text-navy-900">Global Network</p>
                </div>
                <div className="rounded-2xl border border-navy-900/10 bg-slatebg p-4 text-center">
                  <Award className="mx-auto h-6 w-6 text-gold-600" />
                  <p className="mt-2 text-sm font-semibold text-navy-900">Skill Application</p>
                </div>
                <div className="rounded-2xl border border-navy-900/10 bg-slatebg p-4 text-center">
                  <Sparkles className="mx-auto h-6 w-6 text-gold-600" />
                  <p className="mt-2 text-sm font-semibold text-navy-900">Professional Growth</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="/images/internship-nepali.jpg"
                  alt="Nepali hospitality management student in a five-star Abu Dhabi hotel lobby"
                  className="h-[380px] w-full object-cover object-top sm:h-[440px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mutual Benefits Interactive Switcher */}
      <section className="bg-slatebg py-20 lg:py-24">
        <div className="container-x max-w-5xl">
          <div className="text-center">
            <span className="eyebrow justify-center">Mutual Benefits</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
              Value for Every Stakeholder
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-navy-700/80">
              Designed as a win-win bridge connecting ambitious hospitality students, academic
              institutions, and leading Gulf hotel brands.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-navy-900 text-white shadow-md'
                      : 'border border-navy-900/15 bg-white text-navy-800 hover:border-gold-400'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-gold-300' : 'text-gold-600'}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="card-elevated mt-8 p-7 sm:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              {INTERNSHIP_BENEFITS[activeTab].map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 rounded-xl bg-slatebg px-4 py-3.5 text-sm font-medium text-navy-900"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link to="/contact?tab=internship" className="btn-gold">
              Apply for Internship Program
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Application Steps */}
      <section className="py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">How To Apply</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
              4 Steps to Your Gulf Internship
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPLICATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-navy-900/10 bg-slatebg/70 p-6 transition hover:border-gold-400/60 hover:bg-white hover:shadow-md"
              >
                <span className="font-display text-4xl font-semibold text-gold-500/80">
                  {item.step}
                </span>
                <h3 className="mt-4 font-sans text-base font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Document Checklist */}
      <section className="border-t border-navy-900/10 bg-slatebg py-20">
        <div className="container-x max-w-4xl">
          <div className="card-elevated p-8 sm:p-10">
            <div className="text-center">
              <span className="eyebrow justify-center">Student Checklist</span>
              <h2 className="mt-3 text-3xl font-semibold text-navy-900">
                Documents Required to Apply
              </h2>
              <p className="mt-2 text-sm text-navy-700/80">
                Have these ready before submitting your BHM/DHM internship application:
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {INTERNSHIP_DOCUMENTS.map((doc) => (
                <div
                  key={doc}
                  className="flex items-start gap-2.5 rounded-xl bg-slatebg px-4 py-3 text-sm font-medium text-navy-900"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link to="/contact?tab=internship" className="btn-gold">
                Start Internship Application
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
