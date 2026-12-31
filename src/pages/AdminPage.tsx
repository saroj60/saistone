import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Download,
  ExternalLink,
  FileSpreadsheet,
  HelpCircle,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LayoutList,
  Lock,
  LogOut,
  Menu,
  Plus,
  Receipt,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
  TrendingUp,
  Upload,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';
import { useErp } from '../context/ErpContext';
import { ErpWorkspace, type ErpTab } from '../components/admin/ErpWorkspace';
import type { ClientCompany, LeaderMember, ServiceSector } from '../data/siteData';

type AdminTab =
  | 'erp'
  | 'leads'
  | 'general'
  | 'services'
  | 'clients'
  | 'leadership'
  | 'faqs'
  | 'content'
  | 'settings';

const ICON_OPTIONS: ServiceSector['icon'][] = [
  'HardHat',
  'Wrench',
  'Stethoscope',
  'Sprout',
  'ShoppingCart',
  'UtensilsCrossed',
  'ShieldCheck',
];

function readFileAsDataUrl(file: File, onLoad: (url: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onLoad(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

const inputCls =
  'w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20';

const labelCls =
  'mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-600';

export function AdminPage() {
  const data = useSiteData();
  const erp = useErp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<AdminTab>('erp');
  const [erpTab, setErpTab] = useState<ErpTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [leadFilter, setLeadFilter] = useState<'all' | 'employer' | 'candidate' | 'internship' | 'contact'>('all');
  const [toast, setToast] = useState<string | null>(null);

  // Settings password form state
  const [newUsername, setNewUsername] = useState(data.adminUsername);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const ok = data.login(username, password);
    if (!ok) {
      setAuthError('Invalid email or password. Please try again.');
      return;
    }
    setAuthError('');
    setPassword('');
    showToast('Signed in to Admin Dashboard');
  };

  if (!data.isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950 px-5 py-24">
        <PageSEO
          title="Admin Login"
          description="Authorized administrator login for SAI STONE HR Consultancy."
        />
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,164,94,0.16),transparent_40%)]" />
        <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
          <div className="bg-navy-900 px-8 py-8 text-center text-white">
            <div className="flex justify-center">
              <BrandLogo variant="light" />
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-gold-500/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
              <Lock className="h-3.5 w-3.5" />
              Admin Portal
            </div>
            <h1 className="mt-3 font-display text-2xl font-semibold">Content Management</h1>
            <p className="mt-1 text-xs text-white/70">
              Sign in to edit and add services, clients, leadership, FAQs, and contact details.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 p-8">
            {authError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                {authError}
              </div>
            )}

            <div>
              <label htmlFor="admin-user" className={labelCls}>
                Login ID / Email
              </label>
              <input
                id="admin-user"
                type="email"
                required
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your email"
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className={labelCls}>
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputCls}
              />
            </div>

            <button type="submit" className="btn-gold mt-2 w-full justify-center py-3">
              <KeyRound className="h-4 w-4" />
              Sign In to Dashboard
            </button>

            <div className="pt-2 text-center">
              <Link
                to="/"
                className="text-xs font-semibold text-navy-700 hover:text-gold-600 hover:underline"
              >
                ← Back to Public Website
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const erpNavItems: { id: ErpTab; label: string; icon: typeof Settings; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'accounting', label: 'Accounting', icon: FileSpreadsheet },
    { id: 'revenue', label: 'Revenue & Profit', icon: TrendingUp, count: erp.transactions.length },
    { id: 'accounts', label: 'Accounts', icon: Wallet, count: erp.accounts.length },
    { id: 'clients', label: 'Clients (CRM)', icon: Building2, count: data.clients.length },
    { id: 'ledger', label: 'Client Ledger', icon: CreditCard, count: erp.clientPayments.length },
    { id: 'orders', label: 'Job Orders', icon: ClipboardList, count: erp.jobOrders.length },
    { id: 'invoices', label: 'Invoices (AED)', icon: Receipt, count: erp.invoices.length },
    { id: 'staff', label: 'Staff & Attendance', icon: Users, count: erp.staff.length },
  ];

  const navItems: { id: AdminTab; label: string; icon: typeof Settings; count?: number }[] = [
    { id: 'leads', label: 'Leads & CVs Inbox', icon: Inbox, count: data.leads.length },
    { id: 'general', label: 'General & Contact', icon: Settings },
    { id: 'services', label: 'Services', icon: Briefcase, count: data.services.length },
    { id: 'clients', label: 'Clients & JV', icon: Building2, count: data.clients.length },
    { id: 'leadership', label: 'Leadership', icon: Users, count: data.leadership.length },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle, count: data.faqs.length },
    { id: 'content', label: 'Checklists & Text', icon: LayoutList },
    { id: 'settings', label: 'Security & Backup', icon: ShieldCheck },
  ];

  const handleExport = () => {
    const blob = new Blob([data.exportAllData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `saistone-content-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON exported');
  };

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = data.importAllData(reader.result);
        if (res.ok) {
          showToast('Backup imported successfully');
        } else {
          showToast(res.error || 'Import failed');
        }
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCredentialSave = (e: FormEvent) => {
    e.preventDefault();
    if (!newUsername.trim() || !newPassword) {
      showToast('Enter both username and new password');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('Passwords do not match');
      return;
    }
    data.updateCredentials(newUsername, newPassword);
    setNewPassword('');
    setConfirmPassword('');
    showToast('Admin login credentials updated');
  };

  return (
    <div className="flex min-h-screen bg-slatebg">
      <PageSEO
        title="Admin Dashboard"
        description="Manage SAI STONE HR Consultancy ERP and website content."
      />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white shadow-2xl">
          <CheckCircle2 className="h-4 w-4 text-gold-400" />
          {toast}
        </div>
      )}

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Executive Dark Navy Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col bg-navy-950 text-white shadow-2xl transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
          <BrandLogo variant="light" compact />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-400/85">
            ERP System
          </p>
          <div className="space-y-0.5">
            {erpNavItems.map((item) => {
              const Icon = item.icon;
              const active = tab === 'erp' && erpTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab('erp');
                    setErpTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`relative flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition ${
                    active
                      ? 'bg-white/10 text-white shadow-xs'
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {active && (
                    <span className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-gold-400" />
                  )}
                  <span className="inline-flex items-center gap-2.5 truncate">
                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-gold-300' : 'text-white/55'}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.count === 'number' && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        active ? 'bg-gold-500/25 text-gold-200' : 'bg-white/10 text-white/65'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="my-4 h-px bg-white/10" />
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-400/85">
            Website CMS
          </p>
          <div className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`relative flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition ${
                    active
                      ? 'bg-white/10 text-white shadow-xs'
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {active && (
                    <span className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-gold-400" />
                  )}
                  <span className="inline-flex items-center gap-2.5 truncate">
                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-gold-300' : 'text-white/55'}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.count === 'number' && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        active ? 'bg-gold-500/25 text-gold-200' : 'bg-white/10 text-white/65'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500/20 text-xs font-bold uppercase text-gold-300">
              {data.adminUsername.slice(0, 2)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">{data.adminUsername}</p>
              <p className="text-[10px] text-white/55">Administrator</p>
            </div>
            <button
              type="button"
              onClick={() => data.logout()}
              title="Sign Out"
              aria-label="Sign Out"
              className="rounded-lg p-2 text-white/65 transition hover:bg-red-500/20 hover:text-red-200"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Executive Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-navy-900/10 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy-900/15 text-navy-900 hover:bg-slatebg lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-semibold leading-tight text-navy-900 sm:text-xl">
                {tab === 'erp'
                  ? erpNavItems.find((i) => i.id === erpTab)?.label || 'ERP System'
                  : navItems.find((i) => i.id === tab)?.label || 'Website CMS'}
              </h1>
              <p className="hidden text-[11px] text-navy-500 sm:block">
                SAI STONE HR Consultancy — Executive ERP &amp; CMS Suite
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link to="/" className="btn-outline-navy !px-3.5 !py-2 text-xs">
              View Live Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => data.logout()}
              className="hidden items-center gap-1.5 rounded-full bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-red-600 sm:inline-flex"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </header>

        {/* Workspace Container */}
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
            {/* ERP SYSTEM */}
            {tab === 'erp' && (
              <ErpWorkspace onToast={showToast} activeTab={erpTab} onTabChange={setErpTab} />
            )}

            {/* 0. LEADS & APPLICATIONS INBOX */}
            {tab === 'leads' && (() => {
              const filteredLeads =
                leadFilter === 'all'
                  ? data.leads
                  : data.leads.filter((l) => l.type === leadFilter);

              const exportCsv = () => {
                const headers = ['Date', 'Type', 'Status', 'Name', 'Email', 'Phone', 'Summary', 'CV File'];
                const rows = filteredLeads.map((l) => [
                  new Date(l.createdAt).toLocaleString(),
                  l.type,
                  l.status,
                  l.name,
                  l.email,
                  l.phone,
                  l.summary,
                  l.cvFileName || '',
                ]);
                const csv = [headers, ...rows]
                  .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
                  .join('\n');
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `saistone-leads-${new Date().toISOString().slice(0, 10)}.csv`;
                a.click();
                URL.revokeObjectURL(url);
                showToast('Leads exported to CSV');
              };

              return (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-navy-900">
                        Leads &amp; Applications Inbox ({filteredLeads.length})
                      </h2>
                      <p className="text-xs text-navy-600">
                        Every Employer Enquiry, Candidate Registration, and Internship submission is logged here.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {data.leads.length > 0 && (
                        <>
                          <button type="button" onClick={exportCsv} className="btn-gold !px-4 !py-2 text-xs">
                            <Download className="h-3.5 w-3.5" /> Export CSV
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm('Clear all saved leads from this browser?')) {
                                data.clearLeads();
                                showToast('Leads cleared');
                              }
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Clear All
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Filter pills */}
                  <div className="flex flex-wrap gap-2">
                    {(['all', 'employer', 'candidate', 'internship', 'contact'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setLeadFilter(f)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition ${
                          leadFilter === f
                            ? 'bg-navy-900 text-white'
                            : 'border border-navy-900/15 bg-white text-navy-700 hover:border-gold-400'
                        }`}
                      >
                        {f === 'all' ? 'All Leads' : f}
                      </button>
                    ))}
                  </div>

                  {filteredLeads.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-navy-900/20 bg-white p-12 text-center">
                      <Inbox className="mx-auto h-10 w-10 text-navy-300" />
                      <h3 className="mt-3 font-display text-xl font-semibold text-navy-900">
                        No Submissions Yet
                      </h3>
                      <p className="mx-auto mt-1 max-w-md text-sm text-navy-600">
                        Submit a test enquiry on <strong>/hire-talent</strong>,{' '}
                        <strong>/careers</strong>, or <strong>/contact</strong> to see leads appear
                        here instantly.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredLeads.map((lead) => (
                        <div
                          key={lead.id}
                          className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-6"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-navy-900 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                                  {lead.type}
                                </span>
                                <span className="text-xs text-navy-500">
                                  {new Date(lead.createdAt).toLocaleString()}
                                </span>
                              </div>
                              <h3 className="mt-2 font-display text-lg font-semibold text-navy-900">
                                {lead.name}
                              </h3>
                              <p className="text-sm font-medium text-gold-700">{lead.summary}</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              {lead.type === 'employer' ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    erp.addJobOrder({
                                      orderNo: `DL-${new Date().getFullYear()}-${String(
                                        erp.jobOrders.length + 1
                                      ).padStart(3, '0')}`,
                                      clientName:
                                        lead.fields['Company Name'] || lead.name,
                                      sector:
                                        lead.fields['Industry'] ||
                                        lead.fields['Sector'] ||
                                        'General Recruitment',
                                      positions:
                                        lead.fields['Required Job Positions'] ||
                                        lead.summary,
                                      headcountRequired:
                                        Number(
                                          lead.fields['Number of Employees Required'] ||
                                            lead.fields['Workers Needed']
                                        ) || 1,
                                      headcountFilled: 0,
                                      sourceCountry: 'Nepal & India',
                                      targetDate: '',
                                      status: 'Open',
                                      notes: lead.fields['Additional Requirements'] || '',
                                    });
                                    data.updateLeadStatus(lead.id, 'Contacted');
                                    showToast('Converted to ERP Job Order');
                                  }}
                                  className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-semibold text-navy-950 transition hover:bg-gold-400"
                                >
                                  → Job Order
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    erp.addCandidate({
                                      fullName: lead.name,
                                      trade:
                                        lead.fields['Preferred Job Category'] ||
                                        lead.fields['Sector'] ||
                                        'Applicant',
                                      nationality:
                                        lead.fields['Current Location'] || 'Nepal',
                                      passportNo: '',
                                      phone: lead.phone,
                                      clientAssigned: '',
                                      stage: 'New',
                                      salaryAed: 0,
                                      targetDate: '',
                                      notes: lead.summary,
                                    });
                                    data.updateLeadStatus(lead.id, 'Contacted');
                                    showToast('Added to ERP Candidate Pipeline');
                                  }}
                                  className="rounded-full bg-navy-900 px-3 py-1 text-[11px] font-semibold text-gold-300 transition hover:bg-navy-800"
                                >
                                  → ERP Candidate
                                </button>
                              )}
                              <select
                                value={lead.status}
                                onChange={(e) =>
                                  data.updateLeadStatus(
                                    lead.id,
                                    e.target.value as 'New' | 'Contacted' | 'Closed'
                                  )
                                }
                                className="rounded-full border border-navy-900/15 bg-slatebg px-3 py-1 text-xs font-semibold text-navy-900"
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Closed">Closed</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => {
                                  data.deleteLead(lead.id);
                                  showToast('Lead removed');
                                }}
                                className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                                aria-label="Delete lead"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          <div className="mt-4 grid gap-2 border-t border-navy-900/10 pt-4 text-xs text-navy-700 sm:grid-cols-2">
                            {Object.entries(lead.fields)
                              .filter(([, v]) => Boolean(v && v.trim()))
                              .map(([k, v]) => (
                                <div key={k} className="rounded-lg bg-slatebg px-3 py-2">
                                  <span className="font-semibold text-navy-900">{k}:</span> {v}
                                </div>
                              ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* 1. GENERAL & CONTACT */}
            {tab === 'general' && (
              <div className="space-y-6 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl font-semibold text-navy-900">
                    General &amp; Contact Information
                  </h2>
                  <button
                    type="button"
                    onClick={() => showToast('All general settings are auto-saved')}
                    className="btn-gold !px-4 !py-2 text-xs"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Auto-Saved
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Brand Name</label>
                    <input
                      value={data.siteInfo.brandName}
                      onChange={(e) =>
                        data.updateSiteInfo({ ...data.siteInfo, brandName: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Legal Name</label>
                    <input
                      value={data.siteInfo.legalName}
                      onChange={(e) =>
                        data.updateSiteInfo({ ...data.siteInfo, legalName: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Tagline</label>
                    <input
                      value={data.siteInfo.tagline}
                      onChange={(e) =>
                        data.updateSiteInfo({ ...data.siteInfo, tagline: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Hero Badge Text</label>
                    <input
                      value={data.siteInfo.badge}
                      onChange={(e) =>
                        data.updateSiteInfo({ ...data.siteInfo, badge: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Office Hours</label>
                    <input
                      value={data.siteInfo.officeHours}
                      onChange={(e) =>
                        data.updateSiteInfo({ ...data.siteInfo, officeHours: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Physical Address</label>
                    <input
                      value={data.siteInfo.address}
                      onChange={(e) =>
                        data.updateSiteInfo({ ...data.siteInfo, address: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>WhatsApp Link</label>
                    <input
                      value={data.siteInfo.whatsappUrl}
                      onChange={(e) =>
                        data.updateSiteInfo({ ...data.siteInfo, whatsappUrl: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Google Maps Share Link</label>
                    <input
                      value={data.siteInfo.googleMapsUrl}
                      onChange={(e) =>
                        data.updateSiteInfo({ ...data.siteInfo, googleMapsUrl: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Company Profile PDF URL</label>
                    <input
                      value={data.siteInfo.brochureUrl}
                      onChange={(e) =>
                        data.updateSiteInfo({ ...data.siteInfo, brochureUrl: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Lead Notification Email</label>
                    <input
                      value={data.siteInfo.leadNotificationEmail || 'info@saistoneconsultancy.com'}
                      onChange={(e) =>
                        data.updateSiteInfo({
                          ...data.siteInfo,
                          leadNotificationEmail: e.target.value,
                        })
                      }
                      placeholder="info@saistoneconsultancy.com"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Custom Form Endpoint (optional)</label>
                    <input
                      value={data.siteInfo.customFormEndpoint || ''}
                      onChange={(e) =>
                        data.updateSiteInfo({
                          ...data.siteInfo,
                          customFormEndpoint: e.target.value,
                        })
                      }
                      placeholder="Leave blank for FormSubmit auto-relay"
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Phones */}
                <div className="border-t border-navy-900/10 pt-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-sans text-sm font-semibold text-navy-900">Phone Numbers</h3>
                    <button
                      type="button"
                      onClick={() =>
                        data.updateSiteInfo({
                          ...data.siteInfo,
                          phones: [
                            ...data.siteInfo.phones,
                            { label: 'New Line', value: '+971 ', href: 'tel:+971' },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white hover:bg-navy-800"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Phone
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {data.siteInfo.phones.map((p, idx) => (
                      <div key={idx} className="grid items-center gap-2 sm:grid-cols-12">
                        <input
                          value={p.label}
                          onChange={(e) => {
                            const phones = [...data.siteInfo.phones];
                            phones[idx] = { ...p, label: e.target.value };
                            data.updateSiteInfo({ ...data.siteInfo, phones });
                          }}
                          placeholder="Label"
                          className={`${inputCls} sm:col-span-4`}
                        />
                        <input
                          value={p.value}
                          onChange={(e) => {
                            const phones = [...data.siteInfo.phones];
                            const val = e.target.value;
                            phones[idx] = {
                              ...p,
                              value: val,
                              href: `tel:${val.replace(/\s+/g, '')}`,
                            };
                            data.updateSiteInfo({ ...data.siteInfo, phones });
                          }}
                          placeholder="+971 5X XXX XXXX"
                          className={`${inputCls} sm:col-span-7`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const phones = data.siteInfo.phones.filter((_, i) => i !== idx);
                            data.updateSiteInfo({ ...data.siteInfo, phones });
                          }}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-red-600 hover:bg-red-50 sm:col-span-1"
                          aria-label="Remove phone"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Emails */}
                <div className="border-t border-navy-900/10 pt-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-sans text-sm font-semibold text-navy-900">Email Addresses</h3>
                    <button
                      type="button"
                      onClick={() =>
                        data.updateSiteInfo({
                          ...data.siteInfo,
                          emails: [
                            ...data.siteInfo.emails,
                            {
                              label: 'New Desk',
                              value: 'desk@saistoneconsultancy.com',
                              href: 'mailto:desk@saistoneconsultancy.com',
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white hover:bg-navy-800"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Email
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {data.siteInfo.emails.map((em, idx) => (
                      <div key={idx} className="grid items-center gap-2 sm:grid-cols-12">
                        <input
                          value={em.label}
                          onChange={(e) => {
                            const emails = [...data.siteInfo.emails];
                            emails[idx] = { ...em, label: e.target.value };
                            data.updateSiteInfo({ ...data.siteInfo, emails });
                          }}
                          placeholder="Label"
                          className={`${inputCls} sm:col-span-4`}
                        />
                        <input
                          value={em.value}
                          onChange={(e) => {
                            const emails = [...data.siteInfo.emails];
                            const val = e.target.value;
                            emails[idx] = { ...em, value: val, href: `mailto:${val}` };
                            data.updateSiteInfo({ ...data.siteInfo, emails });
                          }}
                          placeholder="email@domain.com"
                          className={`${inputCls} sm:col-span-7`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const emails = data.siteInfo.emails.filter((_, i) => i !== idx);
                            data.updateSiteInfo({ ...data.siteInfo, emails });
                          }}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-red-600 hover:bg-red-50 sm:col-span-1"
                          aria-label="Remove email"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. SERVICES */}
            {tab === 'services' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-navy-900">
                      Services &amp; Industry Sectors ({data.services.length})
                    </h2>
                    <p className="text-xs text-navy-600">
                      Edit, add, or remove recruitment sectors and role checklists.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next: ServiceSector = {
                        id: `sector-${Date.now()}`,
                        title: 'New Industry Sector',
                        shortTitle: 'New Sector',
                        summary: 'Short summary for homepage card.',
                        description: 'Detailed description of manpower solutions in this sector.',
                        icon: 'HardHat',
                        roles: ['Skilled Staff', 'Supervisors'],
                        highlights: ['Vetted candidates', 'Rapid mobilization'],
                      };
                      data.setServices([...data.services, next]);
                      showToast('New service sector added');
                    }}
                    className="btn-gold !px-4 !py-2 text-xs"
                  >
                    <Plus className="h-4 w-4" /> Add Service Sector
                  </button>
                </div>

                {data.services.map((service, idx) => (
                  <div
                    key={service.id}
                    className="space-y-4 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-gold-50 px-3 py-1 text-xs font-semibold text-gold-700">
                        Sector {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          data.setServices(data.services.filter((_, i) => i !== idx));
                          showToast('Service sector removed');
                        }}
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>Full Title</label>
                        <input
                          value={service.title}
                          onChange={(e) => {
                            const updated = [...data.services];
                            updated[idx] = { ...service, title: e.target.value };
                            data.setServices(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Short Title</label>
                        <input
                          value={service.shortTitle}
                          onChange={(e) => {
                            const updated = [...data.services];
                            updated[idx] = { ...service, shortTitle: e.target.value };
                            data.setServices(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Icon</label>
                        <select
                          value={service.icon}
                          onChange={(e) => {
                            const updated = [...data.services];
                            updated[idx] = {
                              ...service,
                              icon: e.target.value as ServiceSector['icon'],
                            };
                            data.setServices(updated);
                          }}
                          className={inputCls}
                        >
                          {ICON_OPTIONS.map((ic) => (
                            <option key={ic} value={ic}>
                              {ic}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>Image URL or Upload</label>
                        <div className="flex gap-2">
                          <input
                            value={service.image || ''}
                            onChange={(e) => {
                              const updated = [...data.services];
                              updated[idx] = { ...service, image: e.target.value || undefined };
                              data.setServices(updated);
                            }}
                            placeholder="/images/..."
                            className={inputCls}
                          />
                          <label className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl border border-navy-900/15 bg-slatebg px-3 text-navy-800 hover:border-gold-500">
                            <Upload className="h-4 w-4" />
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  readFileAsDataUrl(file, (url) => {
                                    const updated = [...data.services];
                                    updated[idx] = { ...service, image: url };
                                    data.setServices(updated);
                                    showToast('Service image uploaded');
                                  });
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>Homepage Summary</label>
                        <input
                          value={service.summary}
                          onChange={(e) => {
                            const updated = [...data.services];
                            updated[idx] = { ...service, summary: e.target.value };
                            data.setServices(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>Full Description</label>
                        <textarea
                          rows={2}
                          value={service.description}
                          onChange={(e) => {
                            const updated = [...data.services];
                            updated[idx] = { ...service, description: e.target.value };
                            data.setServices(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Roles (one per line)</label>
                        <textarea
                          rows={4}
                          value={service.roles.join('\n')}
                          onChange={(e) => {
                            const updated = [...data.services];
                            updated[idx] = {
                              ...service,
                              roles: e.target.value
                                .split('\n')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            };
                            data.setServices(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Highlights (one per line)</label>
                        <textarea
                          rows={4}
                          value={service.highlights.join('\n')}
                          onChange={(e) => {
                            const updated = [...data.services];
                            updated[idx] = {
                              ...service,
                              highlights: e.target.value
                                .split('\n')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            };
                            data.setServices(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 3. CLIENTS & JV PARTNER */}
            {tab === 'clients' && (
              <div className="space-y-5">
                {/* ZIA Partner */}
                <div className="rounded-2xl border border-navy-900/10 bg-navy-950 p-6 text-white shadow-sm">
                  <h2 className="font-display text-xl font-semibold text-gold-300">
                    International Joint Venture Partner
                  </h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-white/60">
                        Partner Name
                      </label>
                      <input
                        value={data.ziaPartner.name}
                        onChange={(e) =>
                          data.updateZiaPartner({ ...data.ziaPartner, name: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white outline-none focus:border-gold-400"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-white/60">
                        Location
                      </label>
                      <input
                        value={data.ziaPartner.location}
                        onChange={(e) =>
                          data.updateZiaPartner({ ...data.ziaPartner, location: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white outline-none focus:border-gold-400"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-white/60">
                        Logo URL
                      </label>
                      <input
                        value={data.ziaPartner.logo}
                        onChange={(e) =>
                          data.updateZiaPartner({ ...data.ziaPartner, logo: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Add Client Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-navy-900">
                      Client Companies ({data.clients.length})
                    </h2>
                    <p className="text-xs text-navy-600">
                      Add, edit, or delete clients and upload logo images directly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next: ClientCompany = {
                        name: 'New Client Company LLC',
                        location: 'UAE',
                        sector: 'Contracting',
                        logo: '/images/clients/bin-hermal.png',
                        featured: false,
                      };
                      data.setClients([next, ...data.clients]);
                      showToast('New client added at top of list');
                    }}
                    className="btn-gold !px-4 !py-2 text-xs"
                  >
                    <Plus className="h-4 w-4" /> Add Client
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {data.clients.map((client, idx) => (
                    <div
                      key={`${client.name}-${idx}`}
                      className="space-y-3 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-12 w-20 items-center justify-center rounded-lg border border-navy-900/10 bg-white p-1.5">
                          <img
                            src={client.logo}
                            alt={client.name}
                            className="max-h-9 w-auto max-w-full object-contain"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-navy-700">
                            <input
                              type="checkbox"
                              checked={Boolean(client.featured)}
                              onChange={(e) => {
                                const updated = [...data.clients];
                                updated[idx] = { ...client, featured: e.target.checked };
                                data.setClients(updated);
                              }}
                              className="rounded border-navy-900/20 text-gold-500"
                            />
                            Key Partner
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              data.setClients(data.clients.filter((_, i) => i !== idx));
                              showToast('Client removed');
                            }}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                            aria-label="Delete client"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className={labelCls}>Company Name</label>
                        <input
                          value={client.name}
                          onChange={(e) => {
                            const updated = [...data.clients];
                            updated[idx] = { ...client, name: e.target.value };
                            data.setClients(updated);
                          }}
                          className={inputCls}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Sector</label>
                          <input
                            value={client.sector}
                            onChange={(e) => {
                              const updated = [...data.clients];
                              updated[idx] = { ...client, sector: e.target.value };
                              data.setClients(updated);
                            }}
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Location</label>
                          <input
                            value={client.location}
                            onChange={(e) => {
                              const updated = [...data.clients];
                              updated[idx] = { ...client, location: e.target.value };
                              data.setClients(updated);
                            }}
                            className={inputCls}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelCls}>Logo URL or Upload</label>
                        <div className="flex gap-2">
                          <input
                            value={client.logo}
                            onChange={(e) => {
                              const updated = [...data.clients];
                              updated[idx] = { ...client, logo: e.target.value };
                              data.setClients(updated);
                            }}
                            className={inputCls}
                          />
                          <label className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl border border-navy-900/15 bg-slatebg px-3 text-navy-800 hover:border-gold-500">
                            <Upload className="h-4 w-4" />
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  readFileAsDataUrl(file, (url) => {
                                    const updated = [...data.clients];
                                    updated[idx] = { ...client, logo: url };
                                    data.setClients(updated);
                                    showToast('Client logo uploaded');
                                  });
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. LEADERSHIP */}
            {tab === 'leadership' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-navy-900">
                      Leadership Team ({data.leadership.length})
                    </h2>
                    <p className="text-xs text-navy-600">
                      Manage executives, bios, contact details, and upload portrait photos.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next: LeaderMember = {
                        name: 'New Executive',
                        role: 'Role Title',
                        region: 'Abu Dhabi, UAE',
                        initials: 'NE',
                        bio: 'Brief executive biography.',
                      };
                      data.setLeadership([...data.leadership, next]);
                      showToast('New team member added');
                    }}
                    className="btn-gold !px-4 !py-2 text-xs"
                  >
                    <Plus className="h-4 w-4" /> Add Member
                  </button>
                </div>

                {data.leadership.map((leader, idx) => (
                  <div
                    key={`${leader.name}-${idx}`}
                    className="space-y-4 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-navy-900/10 bg-white">
                          {leader.photo ? (
                            <img
                              src={leader.photo}
                              alt={leader.name}
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <span className="font-display text-lg font-semibold text-navy-900">
                              {leader.initials}
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-navy-900">{leader.name}</p>
                          <p className="text-xs text-navy-500">{leader.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-navy-700">
                          <input
                            type="checkbox"
                            checked={Boolean(leader.accent)}
                            onChange={(e) => {
                              const updated = [...data.leadership];
                              updated[idx] = { ...leader, accent: e.target.checked };
                              data.setLeadership(updated);
                            }}
                            className="rounded border-navy-900/20 text-gold-500"
                          />
                          Highlight Card
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            data.setLeadership(data.leadership.filter((_, i) => i !== idx));
                            showToast('Team member removed');
                          }}
                          className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>Full Name</label>
                        <input
                          value={leader.name}
                          onChange={(e) => {
                            const updated = [...data.leadership];
                            updated[idx] = { ...leader, name: e.target.value };
                            data.setLeadership(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Role / Title</label>
                        <input
                          value={leader.role}
                          onChange={(e) => {
                            const updated = [...data.leadership];
                            updated[idx] = { ...leader, role: e.target.value };
                            data.setLeadership(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Region</label>
                        <input
                          value={leader.region}
                          onChange={(e) => {
                            const updated = [...data.leadership];
                            updated[idx] = { ...leader, region: e.target.value };
                            data.setLeadership(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Initials (fallback)</label>
                        <input
                          value={leader.initials}
                          onChange={(e) => {
                            const updated = [...data.leadership];
                            updated[idx] = { ...leader, initials: e.target.value };
                            data.setLeadership(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>Photo URL or Upload</label>
                        <div className="flex gap-2">
                          <input
                            value={leader.photo || ''}
                            onChange={(e) => {
                              const updated = [...data.leadership];
                              updated[idx] = { ...leader, photo: e.target.value || undefined };
                              data.setLeadership(updated);
                            }}
                            placeholder="/images/leadership/..."
                            className={inputCls}
                          />
                          <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-navy-900/15 bg-slatebg px-3 text-xs font-semibold text-navy-800 hover:border-gold-500">
                            <Upload className="h-4 w-4" />
                            Upload
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  readFileAsDataUrl(file, (url) => {
                                    const updated = [...data.leadership];
                                    updated[idx] = { ...leader, photo: url };
                                    data.setLeadership(updated);
                                    showToast('Portrait uploaded');
                                  });
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>Biography</label>
                        <textarea
                          rows={2}
                          value={leader.bio}
                          onChange={(e) => {
                            const updated = [...data.leadership];
                            updated[idx] = { ...leader, bio: e.target.value };
                            data.setLeadership(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Email (optional)</label>
                        <input
                          value={leader.email || ''}
                          onChange={(e) => {
                            const updated = [...data.leadership];
                            updated[idx] = { ...leader, email: e.target.value || undefined };
                            data.setLeadership(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Phone (optional)</label>
                        <input
                          value={leader.phone || ''}
                          onChange={(e) => {
                            const updated = [...data.leadership];
                            updated[idx] = { ...leader, phone: e.target.value || undefined };
                            data.setLeadership(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>LinkedIn URL (optional)</label>
                        <input
                          value={leader.linkedin || ''}
                          onChange={(e) => {
                            const updated = [...data.leadership];
                            updated[idx] = { ...leader, linkedin: e.target.value || undefined };
                            data.setLeadership(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 5. FAQs */}
            {tab === 'faqs' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-navy-900">
                      Frequently Asked Questions ({data.faqs.length})
                    </h2>
                    <p className="text-xs text-navy-600">
                      Add, edit, or delete homepage FAQ items.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      data.setFaqs([
                        ...data.faqs,
                        { q: 'New question?', a: 'Write the helpful answer here.' },
                      ]);
                      showToast('New FAQ added');
                    }}
                    className="btn-gold !px-4 !py-2 text-xs"
                  >
                    <Plus className="h-4 w-4" /> Add FAQ
                  </button>
                </div>

                {data.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="space-y-3 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                        FAQ #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          data.setFaqs(data.faqs.filter((_, i) => i !== idx));
                          showToast('FAQ deleted');
                        }}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                        aria-label="Delete FAQ"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      value={faq.q}
                      onChange={(e) => {
                        const updated = [...data.faqs];
                        updated[idx] = { ...faq, q: e.target.value };
                        data.setFaqs(updated);
                      }}
                      className={inputCls}
                      placeholder="Question"
                    />
                    <textarea
                      rows={3}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = [...data.faqs];
                        updated[idx] = { ...faq, a: e.target.value };
                        data.setFaqs(updated);
                      }}
                      className={inputCls}
                      placeholder="Answer"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* 6. CONTENT & CHECKLISTS */}
            {tab === 'content' && (
              <div className="space-y-6">
                {/* Document Checklists */}
                <div className="space-y-5 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-2xl font-semibold text-navy-900">
                    Required Documents Checklists
                  </h2>
                  <div className="grid gap-5 md:grid-cols-3">
                    <div>
                      <label className={labelCls}>Employer Documents (one per line)</label>
                      <textarea
                        rows={7}
                        value={data.employerDocuments.join('\n')}
                        onChange={(e) =>
                          data.setEmployerDocuments(
                            e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean)
                          )
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Job Seeker Documents (one per line)</label>
                      <textarea
                        rows={7}
                        value={data.candidateDocuments.join('\n')}
                        onChange={(e) =>
                          data.setCandidateDocuments(
                            e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean)
                          )
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Internship Documents (one per line)</label>
                      <textarea
                        rows={7}
                        value={data.internshipDocuments.join('\n')}
                        onChange={(e) =>
                          data.setInternshipDocuments(
                            e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean)
                          )
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>

                {/* Internship Benefits */}
                <div className="space-y-5 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-2xl font-semibold text-navy-900">
                    Internship Stakeholder Benefits
                  </h2>
                  <div className="grid gap-5 md:grid-cols-3">
                    <div>
                      <label className={labelCls}>Students (one per line)</label>
                      <textarea
                        rows={7}
                        value={data.internshipBenefits.students.join('\n')}
                        onChange={(e) =>
                          data.setInternshipBenefits({
                            ...data.internshipBenefits,
                            students: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Institutions (one per line)</label>
                      <textarea
                        rows={7}
                        value={data.internshipBenefits.institutions.join('\n')}
                        onChange={(e) =>
                          data.setInternshipBenefits({
                            ...data.internshipBenefits,
                            institutions: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Hotels (one per line)</label>
                      <textarea
                        rows={7}
                        value={data.internshipBenefits.hotels.join('\n')}
                        onChange={(e) =>
                          data.setInternshipBenefits({
                            ...data.internshipBenefits,
                            hotels: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>

                {/* Why Choose Us & Engagement Models */}
                <div className="space-y-5 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-2xl font-semibold text-navy-900">
                    Why Choose Us Points
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {data.whyChoosePoints.map((pt, idx) => (
                      <div key={idx} className="space-y-2 rounded-xl bg-slatebg p-4">
                        <input
                          value={pt.title}
                          onChange={(e) => {
                            const updated = [...data.whyChoosePoints];
                            updated[idx] = { ...pt, title: e.target.value };
                            data.setWhyChoosePoints(updated);
                          }}
                          className={inputCls}
                        />
                        <textarea
                          rows={2}
                          value={pt.desc}
                          onChange={(e) => {
                            const updated = [...data.whyChoosePoints];
                            updated[idx] = { ...pt, desc: e.target.value };
                            data.setWhyChoosePoints(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-5 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-2xl font-semibold text-navy-900">
                    Engagement Models
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {data.engagementModels.map((model, idx) => (
                      <div key={idx} className="space-y-2 rounded-xl bg-slatebg p-4">
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            value={model.title}
                            onChange={(e) => {
                              const updated = [...data.engagementModels];
                              updated[idx] = { ...model, title: e.target.value };
                              data.setEngagementModels(updated);
                            }}
                            className={`${inputCls} col-span-2`}
                          />
                          <input
                            value={model.badge}
                            onChange={(e) => {
                              const updated = [...data.engagementModels];
                              updated[idx] = { ...model, badge: e.target.value };
                              data.setEngagementModels(updated);
                            }}
                            className={inputCls}
                          />
                        </div>
                        <textarea
                          rows={3}
                          value={model.desc}
                          onChange={(e) => {
                            const updated = [...data.engagementModels];
                            updated[idx] = { ...model, desc: e.target.value };
                            data.setEngagementModels(updated);
                          }}
                          className={inputCls}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 7. SECURITY & BACKUP */}
            {tab === 'settings' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleCredentialSave}
                  className="space-y-4 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm sm:p-8"
                >
                  <h2 className="font-display text-2xl font-semibold text-navy-900">
                    Change Admin Login Credentials
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className={labelCls}>New Username</label>
                      <input
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className={inputCls}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelCls}>New Password</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className={inputCls}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Confirm Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={inputCls}
                        required
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-navy !py-2.5 text-sm">
                    <KeyRound className="h-4 w-4" />
                    Update Credentials
                  </button>
                </form>

                <div className="space-y-4 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm sm:p-8">
                  <h2 className="font-display text-2xl font-semibold text-navy-900">
                    Website CMS Backup &amp; Restore
                  </h2>
                  <p className="text-sm text-navy-700/80">
                    Export or restore all website pages, services, clients, leadership, FAQs, and
                    contact settings stored in your browser.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button type="button" onClick={handleExport} className="btn-gold !py-2.5 text-sm">
                      <Download className="h-4 w-4" />
                      Export CMS Backup (JSON)
                    </button>
                    <label className="btn-outline-navy cursor-pointer !py-2.5 text-sm">
                      <Upload className="h-4 w-4" />
                      Import CMS Backup
                      <input
                        type="file"
                        accept="application/json"
                        onChange={handleImport}
                        className="sr-only"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          window.confirm(
                            'Reset all website content back to the original default data?'
                          )
                        ) {
                          data.resetAllData();
                          showToast('All content reset to defaults');
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset CMS Defaults
                    </button>
                  </div>
                </div>

                {/* ERP & Accounting Full Data Backup */}
                <div className="space-y-4 rounded-2xl border border-navy-900/10 bg-navy-950 p-6 text-white shadow-sm sm:p-8">
                  <h2 className="font-display text-2xl font-semibold text-gold-300">
                    ERP &amp; Accounting Data Backup
                  </h2>
                  <p className="text-sm text-white/75">
                    Save or restore all ERP records in one file: <strong>Accounting</strong>,{' '}
                    <strong>Revenue &amp; Expenses</strong>, <strong>Accounts</strong>,{' '}
                    <strong>Client Ledger (Cash/Cheque/Transfer)</strong>,{' '}
                    <strong>Job Orders</strong>, <strong>Invoices</strong>, and{' '}
                    <strong>Staff &amp; Attendance</strong>.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const blob = new Blob([erp.exportErpJson()], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `saistone-erp-backup-${new Date().toISOString().slice(0, 10)}.json`;
                        a.click();
                        URL.revokeObjectURL(url);
                        showToast('Full ERP backup downloaded');
                      }}
                      className="btn-gold !py-2.5 text-sm"
                    >
                      <Download className="h-4 w-4" />
                      Export ERP Backup (JSON)
                    </button>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20">
                      <Upload className="h-4 w-4" />
                      Import ERP Backup
                      <input
                        type="file"
                        accept="application/json"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = () => {
                            if (typeof reader.result === 'string') {
                              const res = erp.importErpJson(reader.result);
                              showToast(
                                res.ok
                                  ? 'ERP data restored successfully!'
                                  : res.error || 'Import failed'
                              );
                            }
                          };
                          reader.readAsText(file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          window.confirm(
                            'Reset ALL ERP & Accounting records back to initial defaults? Export a backup first!'
                          )
                        ) {
                          erp.resetErp();
                          showToast('ERP data reset to defaults');
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-red-400/35 bg-red-500/15 px-5 py-2.5 text-sm font-semibold text-red-200 transition hover:bg-red-500/25"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset ERP Data
                    </button>
                  </div>
                </div>
              </div>
            )}
        </main>
      </div>
    </div>
  );
}
