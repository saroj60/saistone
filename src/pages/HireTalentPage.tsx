import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';
import { submitLead, type LeadSubmissionResult } from '../utils/leadSubmit';

const inputCls =
  'w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20';

const labelCls = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700';

export function HireTalentPage() {
  const { services, siteInfo, employerDocuments, addLead } = useSiteData();
  const [searchParams] = useSearchParams();
  const initialIndustry = searchParams.get('industry') || services[0]?.shortTitle || '';

  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState(initialIndustry);
  const [positions, setPositions] = useState('');
  const [employeeCount, setEmployeeCount] = useState('10');
  const [requirements, setRequirements] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

  const recipientEmail =
    siteInfo.leadNotificationEmail?.trim() ||
    siteInfo.emails[0]?.value ||
    'info@saistoneconsultancy.com';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Anti-spam honeypot
    if (!companyName.trim() || !contactPerson.trim() || !email.trim() || !phone.trim()) {
      setError('Please complete all required company and contact fields.');
      return;
    }
    if (!positions.trim()) {
      setError('Please specify the required job positions.');
      return;
    }
    const countNum = Number(employeeCount);
    if (!Number.isFinite(countNum) || countNum < 1) {
      setError('Please enter a valid number of employees required (at least 1).');
      return;
    }
    setError('');
    setSubmitting(true);

    const fields = {
      'Company Name': companyName,
      'Contact Person': contactPerson,
      Email: email,
      'Phone Number': phone,
      Industry: industry,
      'Required Job Positions': positions,
      'Number of Employees Required': String(countNum),
      'Additional Requirements': requirements || 'N/A',
    };

    addLead({
      type: 'employer',
      name: `${contactPerson} (${companyName})`,
      email,
      phone,
      summary: `${countNum} employees — ${industry} (${positions})`,
      fields,
    });

    const submission = await submitLead({
      type: 'employer',
      subject: `Employer Manpower Enquiry — ${companyName} (${countNum} employees)`,
      recipientEmail,
      customEndpoint: siteInfo.customFormEndpoint,
      fields,
    });

    setResult(submission);
    setSubmitting(false);
  };

  const resetForm = () => {
    setResult(null);
    setCompanyName('');
    setContactPerson('');
    setEmail('');
    setPhone('');
    setPositions('');
    setEmployeeCount('10');
    setRequirements('');
    setError('');
  };

  return (
    <div className="bg-white">
      <PageSEO
        title="Hire Talent | Employer Manpower Enquiry in Abu Dhabi, UAE"
        description="Submit your manpower and recruitment requirements to SAI Stone Consultancy. Fast, compliant staffing solutions across Construction, Hospitality, Healthcare, Security, Retail & Agriculture in the UAE."
        keywords="Hire Talent Abu Dhabi, Manpower Recruitment UAE, Staffing Solutions UAE, Employer Enquiry Recruitment Agency"
        image="/images/sector-construction.jpg"
      />
      <PageHero
        eyebrow="For Employers"
        title="Hire Talent Across the UAE & MENA"
        subtitle="Submit your workforce requirements below. Our Abu Dhabi recruitment consultants will align on candidate profiles, timelines, and mobilization options."
        backgroundImage="/images/sector-construction.jpg"
        backgroundAlt="Engineers and professionals discussing project staffing in the UAE"
      />

      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl bg-navy-950 p-7 text-white shadow-xl">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/20 text-gold-300">
                  <Building2 className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold">
                  Employer Readiness Checklist
                </h2>
                <p className="mt-2 text-sm text-white/75">
                  Having these ready helps accelerate sourcing and visa mobilization:
                </p>
                <ul className="mt-5 space-y-3">
                  {employerDocuments.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-elevated p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                  <ShieldCheck className="h-4 w-4" />
                  Need Urgent Staffing?
                </div>
                <p className="mt-2 text-sm text-navy-700/85">
                  Reach our Abu Dhabi recruitment desk directly for priority manpower requests.
                </p>
                <a
                  href={siteInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1fa855] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#199349]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Recruitment Desk
                </a>
                <Link
                  to="/industries"
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-navy-800 hover:text-gold-600"
                >
                  Explore supported industries
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>

            {/* Form */}
            <div className="lg:col-span-8">
              <div className="card-elevated p-7 sm:p-10">
                <span className="eyebrow">Employer Enquiry System</span>
                <h2 className="mt-2 text-3xl font-semibold text-navy-900">
                  Submit Manpower Requirements
                </h2>
                <p className="mt-2 text-sm text-navy-700/80">
                  Fields marked with <span className="text-red-600">*</span> are required.
                </p>

                {result ? (
                  <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                    <h3 className="mt-4 text-2xl font-semibold text-navy-900">
                      {result.delivered ? 'Enquiry Sent Successfully!' : 'Enquiry Saved'}
                    </h3>
                    <p className="mx-auto mt-2 max-w-lg text-sm text-navy-700">
                      Thank you, <strong>{contactPerson}</strong> from{' '}
                      <strong>{companyName}</strong>. {result.providerMessage}
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={result.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#199349]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Copy on WhatsApp
                      </a>
                      <a href={result.fallbackMailto} className="btn-navy !py-2.5 text-sm">
                        <Mail className="h-4 w-4" />
                        Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="btn-outline-navy !py-2.5 text-sm"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                    {/* Anti-spam honeypot */}
                    <input
                      type="text"
                      name="website_url"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    {error && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {error}
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ht-company" className={labelCls}>
                          Company Name *
                        </label>
                        <input
                          id="ht-company"
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g. Gulf Contracting LLC"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="ht-person" className={labelCls}>
                          Contact Person *
                        </label>
                        <input
                          id="ht-person"
                          type="text"
                          required
                          value={contactPerson}
                          onChange={(e) => setContactPerson(e.target.value)}
                          placeholder="Full name & title"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ht-email" className={labelCls}>
                          Business Email *
                        </label>
                        <input
                          id="ht-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="hr@company.com"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="ht-phone" className={labelCls}>
                          Phone Number *
                        </label>
                        <input
                          id="ht-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+971 5X XXX XXXX"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ht-industry" className={labelCls}>
                          Industry *
                        </label>
                        <select
                          id="ht-industry"
                          value={industry}
                          onChange={(e) => setIndustry(e.target.value)}
                          className={inputCls}
                        >
                          {services.map((s) => (
                            <option key={s.id} value={s.shortTitle}>
                              {s.shortTitle}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="ht-count" className={labelCls}>
                          Number of Employees Required *
                        </label>
                        <input
                          id="ht-count"
                          type="number"
                          min="1"
                          required
                          value={employeeCount}
                          onChange={(e) => setEmployeeCount(e.target.value)}
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ht-positions" className={labelCls}>
                        Required Job Positions *
                      </label>
                      <input
                        id="ht-positions"
                        type="text"
                        required
                        value={positions}
                        onChange={(e) => setPositions(e.target.value)}
                        placeholder="e.g. Site Engineers, Electricians, Plumbers, General Helpers"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label htmlFor="ht-req" className={labelCls}>
                        Additional Requirements
                      </label>
                      <textarea
                        id="ht-req"
                        rows={4}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder="Contract duration, salary range, accommodation/visa terms, certifications, and target mobilization date..."
                        className={inputCls}
                      />
                    </div>

                    <p className="text-xs text-navy-600">
                      By submitting this form, you agree to our{' '}
                      <Link to="/privacy-policy" className="font-semibold text-gold-600 hover:underline">
                        Privacy Policy
                      </Link>
                      . Your company details are used strictly to respond to your recruitment enquiry.
                    </p>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-gold w-full justify-center py-3.5 disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {submitting ? 'Sending Enquiry...' : 'Submit Employer Enquiry'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
