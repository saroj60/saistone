import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Upload,
  UserSearch,
  X,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';
import { submitLead, type LeadSubmissionResult } from '../utils/leadSubmit';

type InquiryTab = 'employer' | 'candidate' | 'internship';

export function ContactPage() {
  const { services: SERVICES, siteInfo: SITE_INFO, addLead } = useSiteData();
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as InquiryTab) || 'employer';
  const initialSector = searchParams.get('sector') || '';

  const [tab, setTab] = useState<InquiryTab>(
    ['employer', 'candidate', 'internship'].includes(initialTab) ? initialTab : 'employer'
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyOrCollege, setCompanyOrCollege] = useState('');
  const [sector, setSector] = useState(initialSector || SERVICES[0].shortTitle);
  const [workerCount, setWorkerCount] = useState('10');
  const [contractDuration, setContractDuration] = useState('Long-Term (2 Years)');
  const [qualification, setQualification] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [passportStatus, setPassportStatus] = useState('Valid Passport');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

  const recipientEmail =
    SITE_INFO.leadNotificationEmail?.trim() ||
    SITE_INFO.emails[0]?.value ||
    'info@saistoneconsultancy.com';

  useEffect(() => {
    const paramTab = searchParams.get('tab') as InquiryTab | null;
    if (paramTab && ['employer', 'candidate', 'internship'].includes(paramTab)) {
      setTab(paramTab);
    }
    const paramSector = searchParams.get('sector');
    if (paramSector) setSector(paramSector);
  }, [searchParams]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file && file.size > 5 * 1024 * 1024) {
      window.alert('CV file must be 5 MB or smaller.');
      return;
    }
    setCvFile(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    setSubmitting(true);

    const fields: Record<string, string> = {
      'Inquiry Type': tab.toUpperCase(),
      Name: fullName,
      Email: email,
      'Phone / WhatsApp': phone,
      'Organization / Location': companyOrCollege || 'N/A',
      Sector: tab !== 'internship' ? sector : 'Hospitality (BHM/DHM)',
      'Workers Needed': tab === 'employer' ? workerCount : '',
      'Contract Duration': tab === 'employer' ? contractDuration : '',
      Qualification: tab !== 'employer' ? qualification : '',
      Experience: tab === 'candidate' ? experienceYears : '',
      'Passport Status': tab !== 'employer' ? passportStatus : '',
      'CV File': cvFile ? cvFile.name : '',
      Message: message,
    };

    addLead({
      type: tab,
      name: companyOrCollege ? `${fullName} (${companyOrCollege})` : fullName,
      email,
      phone,
      summary:
        tab === 'employer'
          ? `${workerCount} workers — ${sector}`
          : tab === 'internship'
            ? `BHM/DHM Internship — ${qualification || 'Applicant'}`
            : `${sector} — ${qualification || experienceYears || 'Candidate'}`,
      fields,
      cvFileName: cvFile?.name,
    });

    const submission = await submitLead({
      type: tab,
      subject: `[${tab.toUpperCase()}] ${fullName} — ${
        tab === 'employer' ? `${workerCount} workers (${sector})` : sector
      }`,
      recipientEmail,
      customEndpoint: SITE_INFO.customFormEndpoint,
      fields,
      file: cvFile,
    });

    setResult(submission);
    setSubmitting(false);
  };

  const resetForm = () => {
    setResult(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setCompanyOrCollege('');
    setQualification('');
    setExperienceYears('');
    setCvFile(null);
    setMessage('');
  };

  const tabs: { id: InquiryTab; label: string; icon: typeof Briefcase }[] = [
    { id: 'employer', label: 'Employer / Staffing', icon: Briefcase },
    { id: 'candidate', label: 'Job Seeker & CV', icon: UserSearch },
    { id: 'internship', label: 'BHM / DHM Internship', icon: GraduationCap },
  ];

  return (
    <div className="bg-white">
      <PageSEO
        title="Contact Us | Manpower Request & Candidate Registration"
        description="Contact SAI STONE HR Consultancy in Abu Dhabi, UAE for employer staffing requests, job seeker CV registration, and BHM/DHM hospitality internships."
        keywords="Contact SAI STONE HR Consultancy, Manpower Request Abu Dhabi, Submit CV UAE Recruitment, Electra Street Abu Dhabi"
        image="/images/hero-contact.jpg"
      />
      <PageHero
        eyebrow="Contact Us"
        title="Let’s Build Your Workforce Together"
        subtitle="Connect with our Abu Dhabi headquarters or Nepal sourcing desk for manpower requests, candidate CV registration, or hospitality internship placements."
        backgroundImage="/images/hero-contact.jpg"
        backgroundAlt="Modern commercial boulevard with glass office towers in Abu Dhabi"
      />

      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Contact Info Sidebar */}
            <div className="space-y-6 lg:col-span-5">
              <div className="card-elevated p-7 sm:p-8">
                <h2 className="text-2xl font-semibold text-navy-900">Get In Touch</h2>
                <p className="mt-2 text-sm text-navy-700/80">
                  Our corporate consultants are available across UAE and Nepal time zones.
                </p>

                <div className="mt-7 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                        Abu Dhabi Headquarters
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-navy-900">
                        {SITE_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                        Phone Numbers
                      </p>
                      {SITE_INFO.phones.map((p) => (
                        <a
                          key={p.value}
                          href={p.href}
                          className="block text-sm font-medium text-navy-900 transition hover:text-gold-600"
                        >
                          {p.value}{' '}
                          <span className="text-xs font-normal text-navy-500">({p.label})</span>
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                        Email Addresses
                      </p>
                      {SITE_INFO.emails.map((em) => (
                        <a
                          key={em.value}
                          href={em.href}
                          className="block truncate text-sm font-medium text-navy-900 transition hover:text-gold-600"
                        >
                          {em.value}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                        Office Hours
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-navy-900">
                        {SITE_INFO.officeHours}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1fa855] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#199349]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Quick Chat on WhatsApp
                </a>
              </div>

              {/* Interactive OpenStreetMap Embed for Electra Street, Abu Dhabi */}
              <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm">
                <iframe
                  title="SAI STONE HR Consultancy Location — Electra Street, Abu Dhabi"
                  src={SITE_INFO.mapEmbedUrl}
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
                <div className="flex items-center justify-between px-5 py-3.5 text-xs">
                  <span className="font-semibold text-navy-900">Electra Street, Abu Dhabi</span>
                  <a
                    href={SITE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-gold-600 hover:underline"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Tabbed Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="card-elevated p-7 sm:p-10">
                <span className="eyebrow">Online Portal</span>
                <h2 className="mt-2 text-3xl font-semibold text-navy-900">
                  Submit a Request or Registration
                </h2>

                {/* Inquiry Type Tabs */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {tabs.map((item) => {
                    const Icon = item.icon;
                    const active = tab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setTab(item.id);
                          setResult(null);
                        }}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                          active
                            ? 'bg-navy-900 text-white shadow-sm'
                            : 'border border-navy-900/15 bg-slatebg text-navy-800 hover:border-gold-400'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 ${active ? 'text-gold-300' : 'text-gold-600'}`}
                        />
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {result ? (
                  <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                    <h3 className="mt-4 text-2xl font-semibold text-navy-900">
                      {result.delivered ? 'Submission Sent!' : 'Submission Saved'}
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-navy-700">
                      Thank you, <strong>{fullName}</strong>. {result.providerMessage}
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={result.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1fa855] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#199349]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Confirm on WhatsApp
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
                        New Submission
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <input
                      type="text"
                      name="website_hp"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Rajesh Sharma"
                          className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+971 5X XXX XXXX"
                          className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="org"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                        >
                          {tab === 'employer'
                            ? 'Company Name *'
                            : tab === 'internship'
                              ? 'College / Institution *'
                              : 'Current City / Country'}
                        </label>
                        <input
                          id="org"
                          type="text"
                          required={tab !== 'candidate'}
                          value={companyOrCollege}
                          onChange={(e) => setCompanyOrCollege(e.target.value)}
                          placeholder={
                            tab === 'employer'
                              ? 'Your organization'
                              : tab === 'internship'
                                ? 'BHM/DHM College name'
                                : 'e.g. Kathmandu, Nepal'
                          }
                          className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                        />
                      </div>
                    </div>

                    {tab !== 'internship' && (
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="sector"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                          >
                            Industry Sector
                          </label>
                          <select
                            id="sector"
                            value={sector}
                            onChange={(e) => setSector(e.target.value)}
                            className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                          >
                            {SERVICES.map((s) => (
                              <option key={s.id} value={s.shortTitle}>
                                {s.shortTitle}
                              </option>
                            ))}
                          </select>
                        </div>

                        {tab === 'employer' ? (
                          <div>
                            <label
                              htmlFor="workerCount"
                              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                            >
                              Number of Workers Needed
                            </label>
                            <input
                              id="workerCount"
                              type="number"
                              min="1"
                              value={workerCount}
                              onChange={(e) => setWorkerCount(e.target.value)}
                              className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                            />
                          </div>
                        ) : (
                          <div>
                            <label
                              htmlFor="experienceYears"
                              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                            >
                              Years of Experience
                            </label>
                            <input
                              id="experienceYears"
                              type="text"
                              value={experienceYears}
                              onChange={(e) => setExperienceYears(e.target.value)}
                              placeholder="e.g. 3 years"
                              className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {tab === 'employer' && (
                      <div>
                        <label
                          htmlFor="contractDuration"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                        >
                          Contract Duration
                        </label>
                        <select
                          id="contractDuration"
                          value={contractDuration}
                          onChange={(e) => setContractDuration(e.target.value)}
                          className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                        >
                          <option value="Long-Term (2 Years)">Long-Term (2 Years)</option>
                          <option value="Short-Term (3–12 Months)">Short-Term (3–12 Months)</option>
                          <option value="Project-Based">Project-Based</option>
                          <option value="Ad Hoc / Urgent">Ad Hoc / Urgent</option>
                        </select>
                      </div>
                    )}

                    {tab !== 'employer' && (
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="passportStatus"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                          >
                            Passport Status
                          </label>
                          <select
                            id="passportStatus"
                            value={passportStatus}
                            onChange={(e) => setPassportStatus(e.target.value)}
                            className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                          >
                            <option value="Valid Passport">Valid Passport</option>
                            <option value="In Process">In Process</option>
                            <option value="Expired / Applying">Expired / Applying</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="qualification"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                          >
                            {tab === 'internship' ? 'Program / Semester' : 'Highest Qualification'}
                          </label>
                          <input
                            id="qualification"
                            type="text"
                            value={qualification}
                            onChange={(e) => setQualification(e.target.value)}
                            placeholder={
                              tab === 'internship'
                                ? 'e.g. BHM — 6th Semester'
                                : 'e.g. Diploma / Bachelor / Trade Cert'
                            }
                            className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                          />
                        </div>
                      </div>
                    )}

                    {tab !== 'employer' && (
                      <div>
                        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700">
                          Upload CV / Resume (PDF, DOC, DOCX)
                        </span>
                        {cvFile ? (
                          <div className="flex items-center justify-between gap-3 rounded-xl border border-gold-400 bg-gold-50/50 px-4 py-3 text-sm text-navy-900">
                            <span className="inline-flex min-w-0 items-center gap-2 font-medium">
                              <FileText className="h-4 w-4 shrink-0 text-gold-600" />
                              <span className="truncate">{cvFile.name}</span>
                              <span className="shrink-0 text-xs text-navy-500">
                                ({(cvFile.size / 1024).toFixed(0)} KB)
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => setCvFile(null)}
                              aria-label="Remove uploaded CV"
                              className="rounded-lg p-1 text-navy-500 hover:bg-white hover:text-navy-900"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-navy-900/15 bg-slatebg/50 px-4 py-5 text-center transition hover:border-gold-500 hover:bg-gold-50/30">
                            <Upload className="h-6 w-6 text-gold-600" />
                            <span className="mt-2 text-sm font-medium text-navy-900">
                              Click to select your CV file
                            </span>
                            <span className="mt-0.5 text-xs text-navy-500">
                              PDF, DOC, or DOCX — attach when dispatching via email
                            </span>
                            <input
                              type="file"
                              accept=".pdf,.doc,.docx"
                              onChange={handleFileChange}
                              className="sr-only"
                            />
                          </label>
                        )}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
                      >
                        {tab === 'employer'
                          ? 'Job Categories, Requirements & Mobilization Timeline *'
                          : tab === 'internship'
                            ? 'Preferred Department & Intake Date *'
                            : 'Role Desired & Experience Summary *'}
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          tab === 'employer'
                            ? 'List required trades/roles, certifications, and target start date...'
                            : tab === 'internship'
                              ? 'Share preferred hotel department (F&B, Front Office, Housekeeping, Kitchen) and intake date...'
                              : 'Summarize your trade skills, past Gulf or domestic experience, and availability...'
                        }
                        className="w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-gold w-full justify-center py-3.5 disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {submitting
                        ? 'Sending...'
                        : tab === 'employer'
                          ? 'Submit Manpower Request'
                          : tab === 'internship'
                            ? 'Submit Internship Application'
                            : 'Register as Candidate'}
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
