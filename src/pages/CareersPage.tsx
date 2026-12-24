import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  GraduationCap,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';
import { submitLead, type LeadSubmissionResult } from '../utils/leadSubmit';

const ALLOWED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const inputCls =
  'w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20';

const labelCls = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700';

export function CareersPage() {
  const { services, siteInfo, candidateDocuments, addLead } = useSiteData();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState(services[0]?.shortTitle || '');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('');
  const [passportStatus, setPassportStatus] = useState('Valid Passport');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

  const recipientEmail =
    siteInfo.leadNotificationEmail?.trim() ||
    siteInfo.emails[0]?.value ||
    'info@saistoneconsultancy.com';

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setCvFile(null);
      setFileError('');
      return;
    }
    const ext = file.name.toLowerCase().split('.').pop();
    const validExt = ext === 'pdf' || ext === 'docx' || ext === 'doc';
    if (!validExt && !ALLOWED_TYPES.includes(file.type)) {
      setFileError('Only PDF, DOC, or DOCX files are allowed.');
      setCvFile(null);
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setFileError('CV file size must be 5 MB or smaller.');
      setCvFile(null);
      return;
    }
    setFileError('');
    setCvFile(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Anti-spam honeypot
    if (!fullName.trim() || !email.trim() || !phone.trim() || !qualification.trim()) {
      setFormError('Please fill in your name, email, phone number, and qualifications.');
      return;
    }
    setFormError('');
    setSubmitting(true);

    const fields = {
      'Full Name': fullName,
      Email: email,
      'Phone / WhatsApp': phone,
      'Current Location': location || 'N/A',
      'Preferred Job Category': category,
      Qualifications: qualification,
      'Work Experience': experience || 'N/A',
      'Passport Status': passportStatus,
      'CV File': cvFile ? cvFile.name : 'Not attached',
      'Additional Notes': notes || 'N/A',
    };

    addLead({
      type: 'candidate',
      name: fullName,
      email,
      phone,
      summary: `${category} — ${qualification}`,
      fields,
      cvFileName: cvFile?.name,
    });

    const submission = await submitLead({
      type: 'candidate',
      subject: `Candidate Registration — ${fullName} (${category})`,
      recipientEmail,
      customEndpoint: siteInfo.customFormEndpoint,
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
    setLocation('');
    setQualification('');
    setExperience('');
    setCvFile(null);
    setFileError('');
    setNotes('');
    setFormError('');
  };

  return (
    <div className="bg-white">
      <PageSEO
        title="Careers & Candidate Registration | Submit Your CV"
        description="Register as a candidate with SAI Stone Consultancy in Abu Dhabi, UAE. Upload your CV in PDF or DOCX format for opportunities in Construction, Hospitality, Healthcare, Security, Retail & Agriculture."
        keywords="Submit CV Abu Dhabi, Recruitment Agency Jobs UAE, Overseas Jobs Nepal India UAE, Careers SAI Stone Consultancy"
        image="/images/sector-hospitality.jpg"
      />
      <PageHero
        eyebrow="Careers Portal"
        title="Build Your Career in the UAE & MENA"
        subtitle="Submit your personal details, qualifications, experience, and CV in PDF or DOCX format. Our recruitment specialists match vetted talent with leading employers."
        backgroundImage="/images/sector-hospitality.jpg"
        backgroundAlt="Hospitality and corporate professionals in Abu Dhabi"
      />

      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="card-elevated p-7">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                  <ShieldCheck className="h-4 w-4" />
                  Candidate Checklist
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold text-navy-900">
                  Prepare Before Applying
                </h2>
                <ul className="mt-5 space-y-3">
                  {candidateDocuments.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5 text-sm text-navy-800">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-navy-950 p-7 text-white shadow-xl">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-500/20 text-gold-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">
                  BHM &amp; DHM Student?
                </h3>
                <p className="mt-2 text-sm text-white/75">
                  Explore our dedicated international hospitality internship placement program
                  bridging Nepal to star hotels in the Gulf.
                </p>
                <Link to="/internship" className="btn-gold mt-5 w-full justify-center !py-2.5 text-xs sm:text-sm">
                  View Internship Program
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>

            {/* Registration Form */}
            <div className="lg:col-span-8">
              <div className="card-elevated p-7 sm:p-10">
                <span className="eyebrow">Candidate Registration</span>
                <h2 className="mt-2 text-3xl font-semibold text-navy-900">Submit Your CV</h2>
                <p className="mt-2 text-sm text-navy-700/80">
                  Securely prepare your profile below. Supported CV formats: PDF or DOCX (max 5
                  MB).
                </p>

                {result ? (
                  <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                    <h3 className="mt-4 text-2xl font-semibold text-navy-900">
                      {result.delivered ? 'Application Submitted!' : 'Registration Saved'}
                    </h3>
                    <p className="mx-auto mt-2 max-w-lg text-sm text-navy-700">
                      Thank you, <strong>{fullName}</strong>. {result.providerMessage}
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={result.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#199349]"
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
                        Submit Another Application
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                    <input
                      type="text"
                      name="company_website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    {formError && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {formError}
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="cr-name" className={labelCls}>
                          Full Name *
                        </label>
                        <input
                          id="cr-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="cr-email" className={labelCls}>
                          Email Address *
                        </label>
                        <input
                          id="cr-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@email.com"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="cr-phone" className={labelCls}>
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="cr-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+971 / +977 / +91"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="cr-location" className={labelCls}>
                          Current City &amp; Country
                        </label>
                        <input
                          id="cr-location"
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. Kathmandu, Nepal"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="cr-category" className={labelCls}>
                          Preferred Job Category *
                        </label>
                        <select
                          id="cr-category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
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
                        <label htmlFor="cr-passport" className={labelCls}>
                          Passport Status
                        </label>
                        <select
                          id="cr-passport"
                          value={passportStatus}
                          onChange={(e) => setPassportStatus(e.target.value)}
                          className={inputCls}
                        >
                          <option value="Valid Passport">Valid Passport</option>
                          <option value="In Process">In Process</option>
                          <option value="Expired / Applying">Expired / Applying</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="cr-qual" className={labelCls}>
                          Qualifications *
                        </label>
                        <input
                          id="cr-qual"
                          type="text"
                          required
                          value={qualification}
                          onChange={(e) => setQualification(e.target.value)}
                          placeholder="e.g. BHM, Diploma in Nursing, Trade Cert"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="cr-exp" className={labelCls}>
                          Work Experience
                        </label>
                        <input
                          id="cr-exp"
                          type="text"
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          placeholder="e.g. 3 years in UAE hospitality"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    {/* Secure CV Upload */}
                    <div>
                      <span className={labelCls}>Upload CV (PDF or DOCX, max 5 MB)</span>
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
                            aria-label="Remove CV file"
                            className="rounded-lg p-1 text-navy-500 hover:bg-white hover:text-navy-900"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-navy-900/15 bg-slatebg/50 px-4 py-6 text-center transition hover:border-gold-500 hover:bg-gold-50/30">
                          <Upload className="h-6 w-6 text-gold-600" />
                          <span className="mt-2 text-sm font-medium text-navy-900">
                            Click to choose your CV file
                          </span>
                          <span className="mt-0.5 text-xs text-navy-500">
                            Validated PDF, DOC, or DOCX — max 5 MB
                          </span>
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                            className="sr-only"
                          />
                        </label>
                      )}
                      {fileError && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{fileError}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cr-notes" className={labelCls}>
                        Additional Skills or Notes
                      </label>
                      <textarea
                        id="cr-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Languages spoken, availability, trade licenses, or preferred emirate..."
                        className={inputCls}
                      />
                    </div>

                    <p className="text-xs text-navy-600">
                      Protected submission: file types and sizes are validated client-side. See our{' '}
                      <Link to="/privacy-policy" className="font-semibold text-gold-600 hover:underline">
                        Privacy Policy
                      </Link>{' '}
                      for how candidate data is handled.
                    </p>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-gold w-full justify-center py-3.5 disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {submitting ? 'Submitting Application...' : 'Submit Candidate Application'}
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
