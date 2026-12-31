import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  FileSpreadsheet,
  Plus,
  Printer,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  useErp,
  type AccountType,
  type AttendanceStatus,
  type CandidateStage,
  type ErpInvoice,
  type InvoiceStatus,
  type JobOrderStatus,
  type PaymentMethod,
  type PaymentRecordType,
  type PaymentStatus,
  type TransactionType,
} from '../../context/ErpContext';
import { useSiteData } from '../../context/SiteDataContext';

export type ErpTab = 'overview' | 'accounting' | 'revenue' | 'accounts' | 'clients' | 'ledger' | 'candidates' | 'orders' | 'invoices' | 'staff';

const CANDIDATE_STAGES: CandidateStage[] = [
  'New',
  'Screening',
  'Trade Tested',
  'Interview',
  'Visa Process',
  'Deployed',
  'Rejected',
];

const ORDER_STATUSES: JobOrderStatus[] = [
  'Open',
  'In Progress',
  'Partially Filled',
  'Completed',
  'On Hold',
];

const INVOICE_STATUSES: InvoiceStatus[] = ['Draft', 'Sent', 'Paid', 'Overdue'];

const inputCls =
  'w-full rounded-xl border border-navy-900/15 bg-slatebg/60 px-3 py-2 text-sm text-navy-900 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/20';

const labelCls = 'mb-1 block text-[11px] font-semibold uppercase tracking-wider text-navy-600';

function exportToCsv(filename: string, headers: string[], rows: (string | number)[][]) {
  const csv = [headers, ...rows]
    .map((r) => r.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ErpWorkspace({
  onToast,
  activeTab,
  onTabChange,
}: {
  onToast: (msg: string) => void;
  activeTab: ErpTab;
  onTabChange: (tab: ErpTab) => void;
}) {
  const erp = useErp();
  const { services, clients, siteInfo } = useSiteData();

  const tab = activeTab;
  const setTab = (next: ErpTab) => {
    onTabChange(next);
    setSearch('');
  };
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('All');
  const [orderFilter, setOrderFilter] = useState<string>('All');
  const [branchFilter, setBranchFilter] = useState<string>('All');
  const [printInvoice, setPrintInvoice] = useState<ErpInvoice | null>(null);

  // Add Candidate state
  const [showAddCandidate, setShowAddCandidate] = useState(false);
  const [cName, setCName] = useState('');
  const [cTrade, setCTrade] = useState('');
  const [cNationality, setCNationality] = useState('Nepal');
  const [cPassport, setCPassport] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cClient, setCClient] = useState('');
  const [cSalary, setCSalary] = useState('');
  const [cDate, setCDate] = useState('');

  // Add Job Order state
  const [showAddOrder, setShowAddOrder] = useState(false);
  const [oNo, setONo] = useState('');
  const [oClient, setOClient] = useState('');
  const [oSector, setOSector] = useState(services[0]?.shortTitle || 'Construction Recruitment');
  const [oPositions, setOPositions] = useState('');
  const [oReq, setOReq] = useState('10');
  const [oSource, setOSource] = useState('Nepal');
  const [oDate, setODate] = useState('');

  // Add Invoice state
  const [showAddInvoice, setShowAddInvoice] = useState(false);
  const [iNo, setINo] = useState('');
  const [iClient, setIClient] = useState('');
  const [iOrderRef, setIOrderRef] = useState('');
  const [iWorkers, setIWorkers] = useState('1');
  const [iAmount, setIAmount] = useState('');
  const [iDueDate, setIDueDate] = useState('');
  const [iNotes, setINotes] = useState('');

  // Add Staff state
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [sName, setSName] = useState('');
  const [sRole, setSRole] = useState('');
  const [sBranch, setSBranch] = useState<'Abu Dhabi, UAE' | 'Kathmandu, Nepal' | 'India'>(
    'Abu Dhabi, UAE'
  );
  const [sPhone, setSPhone] = useState('');
  const [sEmail, setSEmail] = useState('');
  const [sSalary, setSSalary] = useState('');

  // Add Revenue/Expense transaction state
  const [showAddTxn, setShowAddTxn] = useState(false);
  const [tDate, setTDate] = useState(new Date().toISOString().slice(0, 10));
  const [tType, setTType] = useState<TransactionType>('Revenue');
  const [tCategory, setTCategory] = useState('Placement Fee');
  const [tDesc, setTDesc] = useState('');
  const [tAmount, setTAmount] = useState('');
  const [tRef, setTRef] = useState('');

  // Add Account state
  const [showAddAccount, setShowAddAccount] = useState(false);
  const [aName, setAName] = useState('');
  const [aType, setAType] = useState<AccountType>('Bank');
  const [aCurrency, setACurrency] = useState<'AED' | 'NPR' | 'INR' | 'USD'>('AED');
  const [aBank, setABank] = useState('');
  const [aNo, setANo] = useState('');
  const [aBalance, setABalance] = useState('0');
  const [aNotes, setANotes] = useState('');

  // Client Ledger / Payment Records state
  const [ledgerClientFilter, setLedgerClientFilter] = useState('All');
  const [ledgerMethodFilter, setLedgerMethodFilter] = useState('All');
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [pDate, setPDate] = useState(new Date().toISOString().slice(0, 10));
  const [pClient, setPClient] = useState('');
  const [pRecordType, setPRecordType] = useState<PaymentRecordType>('Payment Received');
  const [pMethod, setPMethod] = useState<PaymentMethod>('Online Transfer');
  const [pAmount, setPAmount] = useState('');
  const [pRef, setPRef] = useState('');
  const [pBank, setPBank] = useState('');
  const [pStatus, setPStatus] = useState<PaymentStatus>('Cleared');
  const [pNotes, setPNotes] = useState('');

  // Derived KPI metrics
  const activeOrders = erp.jobOrders.filter(
    (o) => o.status !== 'Completed' && o.status !== 'On Hold'
  ).length;
  const deployedCount = erp.candidates.filter((c) => c.stage === 'Deployed').length;
  const visaCount = erp.candidates.filter((c) => c.stage === 'Visa Process').length;
  void deployedCount;
  void visaCount;
  const totalBilled = erp.invoices.reduce((sum, i) => sum + Number(i.amountAed || 0), 0);
  const invoiceCollected = erp.invoices
    .filter((i) => i.status === 'Paid')
    .reduce((sum, i) => sum + Number(i.amountAed || 0), 0);
  const manualRevenue = erp.transactions
    .filter((t) => t.type === 'Revenue')
    .reduce((sum, t) => sum + Number(t.amountAed || 0), 0);
  const totalExpenses = erp.transactions
    .filter((t) => t.type === 'Expense')
    .reduce((sum, t) => sum + Number(t.amountAed || 0), 0);
  const totalCollected = invoiceCollected + manualRevenue;
  const netProfit = totalCollected - totalExpenses;
  const profitMargin = totalCollected > 0 ? Math.round((netProfit / totalCollected) * 100) : 0;
  const totalPending = totalBilled - invoiceCollected;
  const presentToday = erp.staff.filter((s) => s.attendanceToday === 'Present').length;

  const handleAddCandidate = (e: FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cTrade.trim()) return;
    erp.addCandidate({
      fullName: cName.trim(),
      trade: cTrade.trim(),
      nationality: cNationality.trim(),
      passportNo: cPassport.trim(),
      phone: cPhone.trim(),
      clientAssigned: cClient.trim(),
      stage: 'New',
      salaryAed: Number(cSalary) || 0,
      targetDate: cDate,
      notes: '',
    });
    setCName('');
    setCTrade('');
    setCPassport('');
    setCPhone('');
    setCClient('');
    setCSalary('');
    setCDate('');
    setShowAddCandidate(false);
    onToast('Candidate added to ERP pipeline');
  };

  const handleAddOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!oClient.trim() || !oPositions.trim()) return;
    erp.addJobOrder({
      orderNo: oNo.trim() || `DL-${new Date().getFullYear()}-${String(erp.jobOrders.length + 1).padStart(3, '0')}`,
      clientName: oClient.trim(),
      sector: oSector,
      positions: oPositions.trim(),
      headcountRequired: Number(oReq) || 1,
      headcountFilled: 0,
      sourceCountry: oSource,
      targetDate: oDate,
      status: 'Open',
      notes: '',
    });
    setONo('');
    setOClient('');
    setOPositions('');
    setOReq('10');
    setODate('');
    setShowAddOrder(false);
    onToast('Job order / demand letter created');
  };

  const handleAddInvoice = (e: FormEvent) => {
    e.preventDefault();
    if (!iClient.trim() || !iAmount) return;
    erp.addInvoice({
      invoiceNo:
        iNo.trim() ||
        `INV-${new Date().getFullYear()}-${String(erp.invoices.length + 1).padStart(3, '0')}`,
      clientName: iClient.trim(),
      orderRef: iOrderRef.trim(),
      workersPlaced: Number(iWorkers) || 0,
      amountAed: Number(iAmount) || 0,
      issueDate: new Date().toISOString().slice(0, 10),
      dueDate: iDueDate,
      status: 'Draft',
      notes: iNotes.trim(),
    });
    setINo('');
    setIClient('');
    setIOrderRef('');
    setIWorkers('1');
    setIAmount('');
    setIDueDate('');
    setINotes('');
    setShowAddInvoice(false);
    onToast('Invoice created');
  };

  const handleAddStaff = (e: FormEvent) => {
    e.preventDefault();
    if (!sName.trim() || !sRole.trim()) return;
    erp.addStaff({
      name: sName.trim(),
      role: sRole.trim(),
      branch: sBranch,
      phone: sPhone.trim(),
      email: sEmail.trim(),
      salaryAed: Number(sSalary) || 0,
      attendanceToday: 'Present',
    });
    setSName('');
    setSRole('');
    setSPhone('');
    setSEmail('');
    setSSalary('');
    setShowAddStaff(false);
    onToast('Staff member added');
  };

  const handleAddTransaction = (e: FormEvent, keepOpen = false) => {
    e.preventDefault();
    if (!tDesc.trim() || !tAmount) return;
    erp.addTransaction({
      date: tDate,
      type: tType,
      category: tCategory.trim() || 'General',
      description: tDesc.trim(),
      amountAed: Number(tAmount) || 0,
      reference: tRef.trim(),
    });
    setTDesc('');
    setTAmount('');
    setTRef('');
    if (!keepOpen) setShowAddTxn(false);
    onToast(`${tType} entry recorded${keepOpen ? ' — ready for next' : ''}`);
  };

  const handleAddAccount = (e: FormEvent) => {
    e.preventDefault();
    if (!aName.trim()) return;
    erp.addAccount({
      name: aName.trim(),
      type: aType,
      currency: aCurrency,
      bankName: aBank.trim(),
      accountNo: aNo.trim(),
      balance: Number(aBalance) || 0,
      notes: aNotes.trim(),
    });
    setAName('');
    setABank('');
    setANo('');
    setABalance('0');
    setANotes('');
    setShowAddAccount(false);
    onToast('Account added');
  };

  const handleAddClientPayment = (e: FormEvent, keepOpen = false) => {
    e.preventDefault();
    if (!pClient.trim() || !pAmount) return;
    erp.addClientPayment({
      date: pDate,
      clientName: pClient.trim(),
      recordType: pRecordType,
      paymentMethod: pMethod,
      amountAed: Number(pAmount) || 0,
      referenceNo: pRef.trim(),
      bankName: pBank.trim(),
      status: pStatus,
      notes: pNotes.trim(),
    });
    setPAmount('');
    setPRef('');
    setPBank('');
    setPNotes('');
    if (!keepOpen) setShowAddPayment(false);
    onToast(`${pRecordType} (${pMethod}) saved${keepOpen ? ' — ready for next' : ''}`);
  };

  const totalAedBalance = erp.accounts
    .filter((a) => a.currency === 'AED')
    .reduce((sum, a) => sum + Number(a.balance || 0), 0);

  const filteredCandidates = erp.candidates.filter((c) => {
    const matchStage = stageFilter === 'All' || c.stage === stageFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      c.fullName.toLowerCase().includes(q) ||
      c.trade.toLowerCase().includes(q) ||
      c.passportNo.toLowerCase().includes(q) ||
      c.clientAssigned.toLowerCase().includes(q);
    return matchStage && matchSearch;
  });

  const filteredOrders = erp.jobOrders.filter((o) => {
    const matchStatus = orderFilter === 'All' || o.status === orderFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      o.orderNo.toLowerCase().includes(q) ||
      o.clientName.toLowerCase().includes(q) ||
      o.positions.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <datalist id="erp-txn-categories">
        <option value="Placement Fee" />
        <option value="Consulting Retainer" />
        <option value="Mobilization Fee" />
        <option value="Internship Fee" />
        <option value="Office Rent" />
        <option value="Staff Salary" />
        <option value="Visa & Typing" />
        <option value="Travel & Airfare" />
        <option value="Utilities & Telecom" />
        <option value="Marketing" />
        <option value="Government Fees" />
        <option value="Medical & Insurance" />
      </datalist>

      {/* OVERVIEW */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                Active Job Orders
              </p>
              <p className="mt-2 font-display text-3xl font-semibold text-navy-900">
                {activeOrders}
              </p>
              <p className="mt-1 text-xs text-navy-600">{erp.jobOrders.length} total demand letters</p>
            </div>
            <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                Business Accounts
              </p>
              <p className="mt-2 font-display text-3xl font-semibold text-navy-900">
                {erp.accounts.length}
              </p>
              <p className="mt-1 text-xs text-navy-600">
                AED Balance: {totalAedBalance.toLocaleString()}
              </p>
            </div>
            <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                Total Revenue / Net Profit (AED)
              </p>
              <p className="mt-2 font-display text-3xl font-semibold text-emerald-700">
                {totalCollected.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-navy-600">
                Profit: AED {netProfit.toLocaleString()} • Pending: {totalPending.toLocaleString()}
              </p>
            </div>
            <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                Staff Present Today
              </p>
              <p className="mt-2 font-display text-3xl font-semibold text-gold-600">
                {presentToday} / {erp.staff.length}
              </p>
              <p className="mt-1 text-xs text-navy-600">UAE • Nepal • India hubs</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Pipeline Funnel */}
            <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-navy-900">
                Candidate Deployment Funnel
              </h3>
              <div className="mt-5 space-y-3">
                {CANDIDATE_STAGES.filter((s) => s !== 'Rejected').map((stage) => {
                  const count = erp.candidates.filter((c) => c.stage === stage).length;
                  const pct =
                    erp.candidates.length > 0
                      ? Math.round((count / erp.candidates.length) * 100)
                      : 0;
                  return (
                    <div key={stage}>
                      <div className="mb-1 flex items-center justify-between text-xs font-medium text-navy-800">
                        <span>{stage}</span>
                        <span>
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-slatebg">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-navy-900 to-gold-500 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Demand Letters Progress */}
            <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold text-navy-900">
                  Recent Job Orders
                </h3>
                <button
                  type="button"
                  onClick={() => setTab('orders')}
                  className="text-xs font-semibold text-gold-600 hover:underline"
                >
                  Manage All →
                </button>
              </div>
              {erp.jobOrders.length === 0 ? (
                <p className="mt-6 text-sm text-navy-600">
                  No job orders yet. Click <strong>Job Orders</strong> to create your first Demand
                  Letter, or convert a website lead directly from the <strong>Leads &amp; CVs Inbox</strong>.
                </p>
              ) : (
                <div className="mt-5 space-y-4">
                  {erp.jobOrders.slice(0, 5).map((ord) => {
                    const pct = Math.min(
                      100,
                      Math.round((ord.headcountFilled / Math.max(ord.headcountRequired, 1)) * 100)
                    );
                    return (
                      <div key={ord.id} className="rounded-xl bg-slatebg p-3.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-navy-900">
                            {ord.orderNo} — {ord.clientName}
                          </span>
                          <span className="font-semibold text-gold-700">{ord.status}</span>
                        </div>
                        <p className="mt-1 text-xs text-navy-600">{ord.positions}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white">
                            <div
                              className="h-full rounded-full bg-gold-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-[11px] font-semibold text-navy-700">
                            {ord.headcountFilled}/{ord.headcountRequired}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ACCOUNTING (P&L & BALANCE SUMMARY) */}
      {tab === 'accounting' && (() => {
        const cashRec = erp.clientPayments
          .filter((p) => p.recordType === 'Payment Received' && p.paymentMethod === 'Cash' && p.status === 'Cleared')
          .reduce((s, p) => s + Number(p.amountAed || 0), 0);
        const chequeRec = erp.clientPayments
          .filter((p) => p.recordType === 'Payment Received' && p.paymentMethod === 'Cheque' && p.status === 'Cleared')
          .reduce((s, p) => s + Number(p.amountAed || 0), 0);
        const transferRec = erp.clientPayments
          .filter((p) => p.recordType === 'Payment Received' && (p.paymentMethod === 'Online Transfer' || p.paymentMethod === 'Bank Deposit') && p.status === 'Cleared')
          .reduce((s, p) => s + Number(p.amountAed || 0), 0);
        const pendingCheques = erp.clientPayments
          .filter((p) => p.recordType === 'Payment Received' && p.status === 'Pending Clearance')
          .reduce((s, p) => s + Number(p.amountAed || 0), 0);
        const payrollExp = erp.transactions
          .filter((t) => t.type === 'Expense' && t.category === 'Staff Salary')
          .reduce((s, t) => s + Number(t.amountAed || 0), 0);
        const otherExp = totalExpenses - payrollExp;
        const clientCharges = erp.clientPayments
          .filter((p) => p.recordType === 'Charge / Billed')
          .reduce((s, p) => s + Number(p.amountAed || 0), 0);
        const totalInflow = invoiceCollected + manualRevenue + cashRec + chequeRec + transferRec;
        const netIncome = totalInflow - totalExpenses;
        const accountsReceivable = Math.max(0, totalBilled + clientCharges - totalInflow + manualRevenue);
        const marginPct = totalInflow > 0 ? Math.round((netIncome / totalInflow) * 100) : 0;

        const monthlyMap = new Map<string, { income: number; expense: number }>();
        const touch = (ym: string) => {
          if (!monthlyMap.has(ym)) monthlyMap.set(ym, { income: 0, expense: 0 });
          return monthlyMap.get(ym)!;
        };
        erp.invoices
          .filter((i) => i.status === 'Paid' && i.issueDate)
          .forEach((i) => {
            touch(i.issueDate.slice(0, 7)).income += Number(i.amountAed || 0);
          });
        erp.clientPayments
          .filter((p) => p.recordType === 'Payment Received' && p.status === 'Cleared' && p.date)
          .forEach((p) => {
            touch(p.date.slice(0, 7)).income += Number(p.amountAed || 0);
          });
        erp.transactions.forEach((t) => {
          const ym = (t.date || new Date().toISOString().slice(0, 7)).slice(0, 7);
          if (t.type === 'Revenue') touch(ym).income += Number(t.amountAed || 0);
          else touch(ym).expense += Number(t.amountAed || 0);
        });
        const monthlyRows = Array.from(monthlyMap.entries()).sort((a, b) => b[0].localeCompare(a[0]));

        return (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
              <div>
                <h3 className="font-display text-2xl font-semibold text-navy-900">
                  Accounting &amp; Financial Statement
                </h3>
                <p className="text-xs text-navy-600">
                  Live Profit &amp; Loss, Receivables, Cash/Bank Position &amp; Monthly Summary (AED).
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-outline-navy !px-3.5 !py-2 text-xs"
                >
                  <Printer className="h-3.5 w-3.5" /> Print
                </button>
                <button
                  type="button"
                  onClick={() => {
                    exportToCsv(
                      `saistone-accounting-statement-${new Date().toISOString().slice(0, 10)}.csv`,
                      ['Line Item', 'Category', 'Amount AED'],
                      [
                        ['Paid Invoices', 'Income', invoiceCollected],
                        ['Client Payments (Cash)', 'Income', cashRec],
                        ['Client Payments (Cheque)', 'Income', chequeRec],
                        ['Client Payments (Online/Bank Transfer)', 'Income', transferRec],
                        ['Other Revenue', 'Income', manualRevenue],
                        ['Total Income', 'Total', totalInflow],
                        ['Staff Payroll / Salaries', 'Expense', payrollExp],
                        ['Other Operating Expenses', 'Expense', otherExp],
                        ['Total Expenses', 'Total', totalExpenses],
                        ['Net Profit / (Loss)', 'Net', netIncome],
                        ['Cash & Bank Balance (AED Accounts)', 'Asset', totalAedBalance],
                        ['Accounts Receivable (Pending)', 'Asset', accountsReceivable],
                        ['Cheques Pending Clearance', 'Asset', pendingCheques],
                      ]
                    );
                    onToast('Accounting statement exported to CSV');
                  }}
                  className="btn-gold !px-4 !py-2 text-xs"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" /> Export CSV
                </button>
              </div>
            </div>

            {/* Quick Entry Bar right inside Accounting */}
            <form
              onSubmit={(e) => handleAddTransaction(e, true)}
              className="grid gap-2.5 rounded-2xl border border-gold-300/70 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-2">
                <label className={labelCls}>Quick Type</label>
                <select
                  value={tType}
                  onChange={(e) => {
                    const next = e.target.value as TransactionType;
                    setTType(next);
                    setTCategory(next === 'Revenue' ? 'Placement Fee' : 'Office Rent');
                  }}
                  className={inputCls}
                >
                  <option value="Revenue">+ Revenue</option>
                  <option value="Expense">- Expense</option>
                </select>
              </div>
              <div className="lg:col-span-2">
                <label className={labelCls}>Category</label>
                <input
                  list="erp-txn-categories"
                  value={tCategory}
                  onChange={(e) => setTCategory(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div className="lg:col-span-4">
                <label className={labelCls}>Description *</label>
                <input
                  required
                  value={tDesc}
                  onChange={(e) => setTDesc(e.target.value)}
                  placeholder="Quick description (press Enter to save)"
                  className={inputCls}
                />
              </div>
              <div className="lg:col-span-2">
                <label className={labelCls}>Amount (AED) *</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={tAmount}
                  onChange={(e) => setTAmount(e.target.value)}
                  placeholder="0"
                  className={inputCls}
                />
              </div>
              <div className="lg:col-span-2">
                <button type="submit" className="btn-navy w-full justify-center !py-2.5 text-xs">
                  <Plus className="h-3.5 w-3.5" /> Quick Save
                </button>
              </div>
            </form>

            <div className="grid gap-5 lg:grid-cols-2">
              {/* Income Statement (P&L) */}
              <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
                <h4 className="font-display text-xl font-semibold text-navy-900">
                  Profit &amp; Loss Statement (AED)
                </h4>
                <div className="mt-4 space-y-2.5 text-sm">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Income / Revenue
                  </p>
                  <div className="flex justify-between"><span className="text-navy-700">Paid Invoices</span><span className="font-medium">{invoiceCollected.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-navy-700">Client Cash Payments</span><span className="font-medium">{cashRec.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-navy-700">Client Cheque Payments (Cleared)</span><span className="font-medium">{chequeRec.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-navy-700">Online / Bank Transfers</span><span className="font-medium">{transferRec.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-navy-700">Other Revenue Entries</span><span className="font-medium">{manualRevenue.toLocaleString()}</span></div>
                  <div className="flex justify-between border-t border-navy-900/10 pt-2 font-semibold text-emerald-700">
                    <span>Total Revenue</span><span>AED {totalInflow.toLocaleString()}</span>
                  </div>

                  <p className="pt-3 text-[11px] font-bold uppercase tracking-wider text-red-700">
                    Expenses
                  </p>
                  <div className="flex justify-between"><span className="text-navy-700">Staff Payroll / Salaries</span><span className="font-medium">{payrollExp.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-navy-700">Other Operating Expenses</span><span className="font-medium">{otherExp.toLocaleString()}</span></div>
                  <div className="flex justify-between border-t border-navy-900/10 pt-2 font-semibold text-red-700">
                    <span>Total Expenses</span><span>AED {totalExpenses.toLocaleString()}</span>
                  </div>

                  <div className="mt-3 flex items-center justify-between rounded-xl bg-navy-950 px-4 py-3 text-white">
                    <div>
                      <span className="font-semibold">Net Profit / (Loss)</span>
                      <span className="ml-2 text-xs text-gold-300">({marginPct}% margin)</span>
                    </div>
                    <span className={`font-display text-lg font-semibold ${netIncome >= 0 ? 'text-gold-300' : 'text-red-300'}`}>
                      AED {netIncome.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Balance Snapshot */}
              <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
                <h4 className="font-display text-xl font-semibold text-navy-900">
                  Cash &amp; Receivables Snapshot (AED)
                </h4>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between rounded-xl bg-slatebg px-4 py-3">
                    <span className="text-navy-700">AED Bank &amp; Cash Accounts</span>
                    <span className="font-display text-lg font-semibold text-navy-900">
                      {totalAedBalance.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-gold-50/70 px-4 py-3">
                    <span className="text-gold-900">Accounts Receivable (Pending)</span>
                    <span className="font-display text-lg font-semibold text-gold-800">
                      {accountsReceivable.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slatebg px-4 py-3">
                    <span className="text-navy-700">Cheques Pending Clearance</span>
                    <span className="font-display text-lg font-semibold text-navy-900">
                      {pendingCheques.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-emerald-50/70 px-4 py-3">
                    <span className="text-emerald-900">Unpaid / Overdue Invoices</span>
                    <span className="font-display text-lg font-semibold text-emerald-800">
                      {totalPending.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Monthly Summary */}
            <div className="overflow-x-auto rounded-2xl border border-navy-900/10 bg-white shadow-sm">
              <div className="border-b border-navy-900/10 px-5 py-3.5">
                <h4 className="font-display text-lg font-semibold text-navy-900">
                  Monthly Summary
                </h4>
              </div>
              {monthlyRows.length === 0 ? (
                <p className="p-8 text-center text-sm text-navy-600">
                  No dated financial entries yet. Add invoices, client payments, or revenue/expense
                  entries to populate monthly reports automatically.
                </p>
              ) : (
                <table className="w-full min-w-[520px] text-left text-xs">
                  <thead className="border-b border-navy-900/10 bg-slatebg text-[11px] uppercase tracking-wider text-navy-600">
                    <tr>
                      <th className="px-4 py-3">Month</th>
                      <th className="px-4 py-3 text-right">Income (AED)</th>
                      <th className="px-4 py-3 text-right">Expenses (AED)</th>
                      <th className="px-4 py-3 text-right">Net (AED)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-900/5">
                    {monthlyRows.map(([ym, row]) => {
                      const net = row.income - row.expense;
                      return (
                        <tr key={ym} className="hover:bg-slatebg/50">
                          <td className="px-4 py-3 font-semibold text-navy-900">{ym}</td>
                          <td className="px-4 py-3 text-right font-semibold text-emerald-700">
                            {row.income.toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-right font-semibold text-red-700">
                            {row.expense.toLocaleString()}
                          </td>
                          <td className={`px-4 py-3 text-right font-semibold ${net >= 0 ? 'text-navy-900' : 'text-red-700'}`}>
                            {net.toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        );
      })()}

      {/* REVENUE & PROFIT */}
      {tab === 'revenue' && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                Total Revenue (AED)
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-emerald-800">
                {totalCollected.toLocaleString()}
              </p>
              <p className="mt-1 text-[11px] text-emerald-700">
                Paid Invoices: {invoiceCollected.toLocaleString()} • Other: {manualRevenue.toLocaleString()}
              </p>
            </div>
            <div className="rounded-2xl border border-red-200 bg-red-50/70 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-red-700">
                Total Expenses (AED)
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-red-800">
                {totalExpenses.toLocaleString()}
              </p>
              <p className="mt-1 text-[11px] text-red-700">Operating &amp; mobilization costs</p>
            </div>
            <div className="rounded-2xl border border-navy-900/10 bg-navy-950 p-5 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                Net Profit (AED)
              </p>
              <p
                className={`mt-1 font-display text-2xl font-semibold ${
                  netProfit >= 0 ? 'text-white' : 'text-red-300'
                }`}
              >
                {netProfit.toLocaleString()}
              </p>
              <p className="mt-1 text-[11px] text-white/70">Margin: {profitMargin}%</p>
            </div>
            <div className="rounded-2xl border border-gold-200 bg-gold-50/70 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                Pending Receivables (AED)
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-gold-900">
                {totalPending.toLocaleString()}
              </p>
              <p className="mt-1 text-[11px] text-gold-700">Unpaid / overdue invoices</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm">
            <div>
              <h3 className="font-display text-xl font-semibold text-navy-900">
                Revenue &amp; Expense Ledger
              </h3>
              <p className="text-xs text-navy-600">
                Paid invoices count automatically toward Total Revenue. Log additional income or
                expenses below.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  exportToCsv(
                    `saistone-revenue-ledger-${new Date().toISOString().slice(0, 10)}.csv`,
                    ['Date', 'Type', 'Category', 'Description', 'Reference', 'Amount AED'],
                    erp.transactions.map((t) => [
                      t.date,
                      t.type,
                      t.category,
                      t.description,
                      t.reference,
                      t.amountAed,
                    ])
                  );
                  onToast('Revenue ledger exported to CSV');
                }}
                className="btn-outline-navy !px-3.5 !py-2 text-xs"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" /> CSV
              </button>
              <button
                type="button"
                onClick={() => setShowAddTxn((p) => !p)}
                className="btn-gold !px-4 !py-2 text-xs"
              >
                <Plus className="h-3.5 w-3.5" /> Add Entry
              </button>
            </div>
          </div>

          {showAddTxn && (
            <form
              onSubmit={handleAddTransaction}
              className="grid gap-3 rounded-2xl border border-gold-300 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-3"
            >
              <div>
                <label className={labelCls}>Date *</label>
                <input type="date" required value={tDate} onChange={(e) => setTDate(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Type *</label>
                <select
                  value={tType}
                  onChange={(e) => {
                    const next = e.target.value as TransactionType;
                    setTType(next);
                    setTCategory(next === 'Revenue' ? 'Placement Fee' : 'Office Rent');
                  }}
                  className={inputCls}
                >
                  <option value="Revenue">Revenue (Income)</option>
                  <option value="Expense">Expense (Cost)</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Category</label>
                <input
                  list="erp-txn-categories"
                  value={tCategory}
                  onChange={(e) => setTCategory(e.target.value)}
                  placeholder={tType === 'Revenue' ? 'Placement Fee / Consulting' : 'Visa / Rent / Payroll'}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Description *</label>
                <input
                  required
                  autoFocus
                  value={tDesc}
                  onChange={(e) => setTDesc(e.target.value)}
                  placeholder="e.g. Consulting retainer or Abu Dhabi office rent"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Amount (AED) *</label>
                <input type="number" min="1" required value={tAmount} onChange={(e) => setTAmount(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Reference (optional)</label>
                <input value={tRef} onChange={(e) => setTRef(e.target.value)} placeholder="Receipt / INV #" className={inputCls} />
              </div>
              <div className="flex flex-wrap items-end justify-end gap-2 sm:col-span-2">
                <button type="button" onClick={() => setShowAddTxn(false)} className="btn-outline-navy !py-2 text-xs">
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    if (!tDesc.trim() || !tAmount) return;
                    handleAddTransaction(e as unknown as FormEvent, true);
                  }}
                  className="btn-gold !py-2 text-xs"
                >
                  Save &amp; Add Another
                </button>
                <button type="submit" className="btn-navy !py-2 text-xs">
                  Save Entry
                </button>
              </div>
            </form>
          )}

          {erp.transactions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-navy-900/20 bg-white p-10 text-center text-sm text-navy-600">
              No manual revenue or expense entries yet. Click <strong>+ Add Entry</strong> above, or
              mark invoices as <strong>Paid</strong> to see revenue update automatically.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-navy-900/10 bg-white shadow-sm">
              <table className="w-full min-w-[700px] text-left text-xs">
                <thead className="border-b border-navy-900/10 bg-slatebg text-[11px] uppercase tracking-wider text-navy-600">
                  <tr>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Ref</th>
                    <th className="px-4 py-3 text-right">Amount (AED)</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-900/5">
                  {erp.transactions.map((t) => (
                    <tr key={t.id} className="hover:bg-slatebg/50">
                      <td className="px-4 py-3 text-navy-600">{t.date}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            t.type === 'Revenue'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {t.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-medium text-navy-800">{t.category}</td>
                      <td className="px-4 py-3 text-navy-800">{t.description}</td>
                      <td className="px-4 py-3 text-navy-500">{t.reference || '—'}</td>
                      <td
                        className={`px-4 py-3 text-right font-semibold ${
                          t.type === 'Revenue' ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {t.type === 'Revenue' ? '+' : '-'}
                        {t.amountAed.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            erp.deleteTransaction(t.id);
                            onToast('Entry removed');
                          }}
                          className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                          aria-label="Delete entry"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ACCOUNTS (BANK & CASH) */}
      {tab === 'accounts' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy-950 p-6 text-white shadow-sm">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                Total AED Accounts Balance
              </p>
              <p className="mt-1 font-display text-3xl font-semibold">
                AED {totalAedBalance.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-white/70">
                {erp.accounts.length} business account(s) across UAE, Nepal &amp; India
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  exportToCsv(
                    `saistone-accounts-${new Date().toISOString().slice(0, 10)}.csv`,
                    ['Account Name', 'Type', 'Currency', 'Bank / Branch', 'Account No / IBAN', 'Balance', 'Notes'],
                    erp.accounts.map((a) => [
                      a.name,
                      a.type,
                      a.currency,
                      a.bankName,
                      a.accountNo,
                      a.balance,
                      a.notes,
                    ])
                  );
                  onToast('Accounts exported to CSV');
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" /> CSV
              </button>
              <button
                type="button"
                onClick={() => setShowAddAccount((p) => !p)}
                className="btn-gold !px-4 !py-2 text-xs"
              >
                <Plus className="h-3.5 w-3.5" /> Add Account
              </button>
            </div>
          </div>

          {showAddAccount && (
            <form
              onSubmit={handleAddAccount}
              className="grid gap-3 rounded-2xl border border-gold-300 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4"
            >
              <div>
                <label className={labelCls}>Account Name *</label>
                <input required value={aName} onChange={(e) => setAName(e.target.value)} placeholder="e.g. ENBD Corporate" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Type</label>
                <select value={aType} onChange={(e) => setAType(e.target.value as AccountType)} className={inputCls}>
                  <option value="Bank">Bank</option>
                  <option value="Cash">Cash</option>
                  <option value="Petty Cash">Petty Cash</option>
                  <option value="Wallet">Wallet</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Currency</label>
                <select value={aCurrency} onChange={(e) => setACurrency(e.target.value as 'AED' | 'NPR' | 'INR' | 'USD')} className={inputCls}>
                  <option value="AED">AED</option>
                  <option value="NPR">NPR</option>
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Opening Balance</label>
                <input type="number" value={aBalance} onChange={(e) => setABalance(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Bank / Branch</label>
                <input value={aBank} onChange={(e) => setABank(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Account / IBAN No.</label>
                <input value={aNo} onChange={(e) => setANo(e.target.value)} className={inputCls} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Notes</label>
                <input value={aNotes} onChange={(e) => setANotes(e.target.value)} className={inputCls} />
              </div>
              <div className="flex justify-end gap-2 sm:col-span-2 lg:col-span-4">
                <button type="button" onClick={() => setShowAddAccount(false)} className="btn-outline-navy !py-2 text-xs">
                  Cancel
                </button>
                <button type="submit" className="btn-navy !py-2 text-xs">
                  Save Account
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {erp.accounts.map((acc) => (
              <div
                key={acc.id}
                className="flex flex-col justify-between rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="rounded-full bg-gold-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                        {acc.type} • {acc.currency}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold text-navy-900">
                        {acc.name}
                      </h3>
                      {acc.bankName && (
                        <p className="text-xs text-navy-600">{acc.bankName}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        erp.deleteAccount(acc.id);
                        onToast('Account removed');
                      }}
                      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      aria-label="Delete account"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {acc.accountNo && (
                    <p className="mt-2 rounded-lg bg-slatebg px-2.5 py-1.5 font-mono text-[11px] text-navy-700">
                      {acc.accountNo}
                    </p>
                  )}
                  {acc.notes && <p className="mt-2 text-xs text-navy-600">{acc.notes}</p>}
                </div>

                <div className="mt-4 border-t border-navy-900/10 pt-3">
                  <label className={labelCls}>Current Balance ({acc.currency})</label>
                  <input
                    type="number"
                    value={acc.balance}
                    onChange={(e) =>
                      erp.updateAccount(acc.id, { balance: Number(e.target.value) || 0 })
                    }
                    className={`${inputCls} font-display text-lg font-semibold`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CLIENT MANAGEMENT (CRM & BILLING LINKED) */}
      {tab === 'clients' && (() => {
        const q = search.toLowerCase();
        const filteredClients = clients.filter(
          (c) =>
            !q ||
            c.name.toLowerCase().includes(q) ||
            c.sector.toLowerCase().includes(q) ||
            c.location.toLowerCase().includes(q)
        );
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search client name, sector, location..."
                  className={`${inputCls} pl-9`}
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  exportToCsv(
                    `saistone-erp-clients-${new Date().toISOString().slice(0, 10)}.csv`,
                    ['Client', 'Sector', 'Location', 'Job Orders', 'Candidates', 'Billed AED', 'Paid AED', 'Pending AED'],
                    filteredClients.map((c) => {
                      const ordCount = erp.jobOrders.filter((o) => o.clientName === c.name).length;
                      const cndCount = erp.candidates.filter((x) => x.clientAssigned === c.name).length;
                      const cInvs = erp.invoices.filter((i) => i.clientName === c.name);
                      const billed = cInvs.reduce((s, i) => s + Number(i.amountAed || 0), 0);
                      const paid = cInvs.filter((i) => i.status === 'Paid').reduce((s, i) => s + Number(i.amountAed || 0), 0);
                      return [c.name, c.sector, c.location, ordCount, cndCount, billed, paid, billed - paid];
                    })
                  );
                  onToast('Client summary exported to CSV');
                }}
                className="btn-outline-navy !px-3.5 !py-2 text-xs"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" /> CSV
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-navy-900/10 bg-white shadow-sm">
              <table className="w-full min-w-[820px] text-left text-xs">
                <thead className="border-b border-navy-900/10 bg-slatebg text-[11px] uppercase tracking-wider text-navy-600">
                  <tr>
                    <th className="px-4 py-3">Client Company</th>
                    <th className="px-4 py-3">Sector / Location</th>
                    <th className="px-4 py-3 text-center">Orders</th>
                    <th className="px-4 py-3 text-center">Candidates</th>
                    <th className="px-4 py-3 text-right">Billed (AED)</th>
                    <th className="px-4 py-3 text-right">Pending (AED)</th>
                    <th className="px-4 py-3 text-right">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-900/5">
                  {filteredClients.map((c) => {
                    const ordCount = erp.jobOrders.filter((o) => o.clientName === c.name).length;
                    const cndCount = erp.candidates.filter((x) => x.clientAssigned === c.name).length;
                    const cInvs = erp.invoices.filter((i) => i.clientName === c.name);
                    const billed = cInvs.reduce((s, i) => s + Number(i.amountAed || 0), 0);
                    const paid = cInvs
                      .filter((i) => i.status === 'Paid')
                      .reduce((s, i) => s + Number(i.amountAed || 0), 0);
                    const pending = billed - paid;
                    return (
                      <tr key={c.name} className="hover:bg-slatebg/50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-12 shrink-0 items-center justify-center rounded-lg border border-navy-900/10 bg-white p-1">
                              <img
                                src={c.logo}
                                alt={c.name}
                                className="max-h-7 w-auto max-w-full object-contain"
                              />
                            </div>
                            <span className="font-semibold text-navy-900">{c.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-navy-600">
                          {c.sector}
                          <span className="block text-[11px] font-semibold text-gold-600">
                            {c.location}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center font-semibold text-navy-900">
                          {ordCount}
                        </td>
                        <td className="px-4 py-3 text-center font-semibold text-navy-900">
                          {cndCount}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-navy-900">
                          {billed.toLocaleString()}
                        </td>
                        <td
                          className={`px-4 py-3 text-right font-semibold ${
                            pending > 0 ? 'text-gold-700' : 'text-emerald-700'
                          }`}
                        >
                          {pending.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setOClient(c.name);
                                setShowAddOrder(true);
                                setTab('orders');
                              }}
                              className="rounded-full bg-navy-900 px-2.5 py-1 text-[10px] font-semibold text-gold-300 hover:bg-navy-800"
                            >
                              + Demand
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setIClient(c.name);
                                setShowAddInvoice(true);
                                setTab('invoices');
                              }}
                              className="rounded-full bg-gold-500 px-2.5 py-1 text-[10px] font-semibold text-navy-950 hover:bg-gold-400"
                            >
                              + Invoice
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })()}

      {/* CLIENT LEDGER (CASH / CHEQUE / ONLINE TRANSFER / PENDING) */}
      {tab === 'ledger' && (() => {
        const cashReceived = erp.clientPayments
          .filter((p) => p.recordType === 'Payment Received' && p.paymentMethod === 'Cash' && p.status === 'Cleared')
          .reduce((s, p) => s + Number(p.amountAed || 0), 0);
        const chequeReceived = erp.clientPayments
          .filter((p) => p.recordType === 'Payment Received' && p.paymentMethod === 'Cheque' && p.status === 'Cleared')
          .reduce((s, p) => s + Number(p.amountAed || 0), 0);
        const transferReceived = erp.clientPayments
          .filter((p) => p.recordType === 'Payment Received' && (p.paymentMethod === 'Online Transfer' || p.paymentMethod === 'Bank Deposit') && p.status === 'Cleared')
          .reduce((s, p) => s + Number(p.amountAed || 0), 0);
        const pendingClearance = erp.clientPayments
          .filter((p) => p.recordType === 'Payment Received' && p.status === 'Pending Clearance')
          .reduce((s, p) => s + Number(p.amountAed || 0), 0);
        const totalCharges = erp.clientPayments
          .filter((p) => p.recordType === 'Charge / Billed')
          .reduce((s, p) => s + Number(p.amountAed || 0), 0);
        const totalClearedReceived = cashReceived + chequeReceived + transferReceived;
        const ledgerPending = Math.max(0, totalCharges + totalBilled - (totalClearedReceived + invoiceCollected));

        const q = search.toLowerCase();
        const filteredPayments = erp.clientPayments.filter((p) => {
          const matchClient = ledgerClientFilter === 'All' || p.clientName === ledgerClientFilter;
          const matchMethod = ledgerMethodFilter === 'All' || p.paymentMethod === ledgerMethodFilter;
          const matchSearch =
            !q ||
            p.clientName.toLowerCase().includes(q) ||
            p.referenceNo.toLowerCase().includes(q) ||
            p.bankName.toLowerCase().includes(q) ||
            p.notes.toLowerCase().includes(q);
          return matchClient && matchMethod && matchSearch;
        });

        return (
          <div className="space-y-5">
            {/* KPI Strip */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                  Cash Received (AED)
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-emerald-800">
                  {cashReceived.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                  Cheque Cleared (AED)
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-navy-900">
                  {chequeReceived.toLocaleString()}
                </p>
                <p className="mt-0.5 text-[11px] text-gold-700">
                  Pending clearance: {pendingClearance.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                  Online / Bank Transfer (AED)
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-navy-900">
                  {transferReceived.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl border border-gold-300 bg-navy-950 p-4 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                  Total Pending Amount (AED)
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-gold-200">
                  {ledgerPending.toLocaleString()}
                </p>
                <p className="mt-0.5 text-[11px] text-white/65">
                  Across invoices &amp; client charges
                </p>
              </div>
            </div>

            {/* Filter & Action Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search client, cheque no., bank, ref..."
                  className={`${inputCls} pl-9`}
                />
              </div>
              <select
                value={ledgerClientFilter}
                onChange={(e) => setLedgerClientFilter(e.target.value)}
                className="max-w-[180px] rounded-xl border border-navy-900/15 bg-slatebg px-3 py-2 text-xs font-semibold text-navy-900"
              >
                <option value="All">All Clients</option>
                {clients.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
              <select
                value={ledgerMethodFilter}
                onChange={(e) => setLedgerMethodFilter(e.target.value)}
                className="rounded-xl border border-navy-900/15 bg-slatebg px-3 py-2 text-xs font-semibold text-navy-900"
              >
                <option value="All">All Methods</option>
                <option value="Cash">Cash</option>
                <option value="Cheque">Cheque</option>
                <option value="Online Transfer">Online Transfer</option>
                <option value="Bank Deposit">Bank Deposit</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  exportToCsv(
                    `saistone-client-ledger-${new Date().toISOString().slice(0, 10)}.csv`,
                    ['Date', 'Client', 'Type', 'Method', 'Amount AED', 'Ref / Cheque No', 'Bank', 'Status', 'Notes'],
                    filteredPayments.map((p) => [
                      p.date,
                      p.clientName,
                      p.recordType,
                      p.paymentMethod,
                      p.amountAed,
                      p.referenceNo,
                      p.bankName,
                      p.status,
                      p.notes,
                    ])
                  );
                  onToast('Client ledger exported to CSV');
                }}
                className="btn-outline-navy !px-3.5 !py-2 text-xs"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" /> CSV
              </button>
              <button
                type="button"
                onClick={() => setShowAddPayment((v) => !v)}
                className="btn-gold !px-4 !py-2 text-xs"
              >
                <Plus className="h-3.5 w-3.5" /> Record Transaction
              </button>
            </div>

            {/* Add Transaction Form */}
            {showAddPayment && (
              <form
                onSubmit={handleAddClientPayment}
                className="grid gap-3 rounded-2xl border border-gold-300 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4"
              >
                <div>
                  <label className={labelCls}>Date *</label>
                  <input type="date" required value={pDate} onChange={(e) => setPDate(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Client Company *</label>
                  <input required autoFocus list="erp-clients-list" value={pClient} onChange={(e) => setPClient(e.target.value)} placeholder="Select or type client" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Transaction Type</label>
                  <select value={pRecordType} onChange={(e) => setPRecordType(e.target.value as PaymentRecordType)} className={inputCls}>
                    <option value="Payment Received">Payment Received</option>
                    <option value="Charge / Billed">Charge / Billed</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Payment Method</label>
                  <select
                    value={pMethod}
                    onChange={(e) => {
                      const next = e.target.value as PaymentMethod;
                      setPMethod(next);
                      setPStatus(next === 'Cheque' ? 'Pending Clearance' : 'Cleared');
                    }}
                    className={inputCls}
                  >
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Online Transfer">Online Transfer</option>
                    <option value="Bank Deposit">Bank Deposit</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Amount (AED) *</label>
                  <input type="number" min="1" required value={pAmount} onChange={(e) => setPAmount(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Cheque / Ref / Receipt No.</label>
                  <input value={pRef} onChange={(e) => setPRef(e.target.value)} placeholder="e.g. CHQ-40921 / TRF-88" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Bank Name (if Cheque/Transfer)</label>
                  <input value={pBank} onChange={(e) => setPBank(e.target.value)} placeholder="e.g. FAB / ENBD / ADCB" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Status</label>
                  <select value={pStatus} onChange={(e) => setPStatus(e.target.value as PaymentStatus)} className={inputCls}>
                    <option value="Cleared">Cleared</option>
                    <option value="Pending Clearance">Pending Clearance</option>
                    <option value="Bounced">Bounced</option>
                  </select>
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className={labelCls}>Notes</label>
                  <input value={pNotes} onChange={(e) => setPNotes(e.target.value)} placeholder="Invoice ref, installment details, remarks..." className={inputCls} />
                </div>
                <div className="flex flex-wrap items-end justify-end gap-2">
                  <button type="button" onClick={() => setShowAddPayment(false)} className="btn-outline-navy !py-2 text-xs">
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      if (!pClient.trim() || !pAmount) return;
                      handleAddClientPayment(e as unknown as FormEvent, true);
                    }}
                    className="btn-gold !py-2 text-xs"
                  >
                    Save &amp; Add Next
                  </button>
                  <button type="submit" className="btn-navy !py-2 text-xs">
                    Save Record
                  </button>
                </div>
              </form>
            )}

            {/* Ledger Table */}
            {filteredPayments.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-navy-900/20 bg-white p-10 text-center text-sm text-navy-600">
                No client transactions recorded yet. Click <strong>+ Record Transaction</strong> to log
                Cash, Cheque, or Online Transfer payments and client charges.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-navy-900/10 bg-white shadow-sm">
                <table className="w-full min-w-[860px] text-left text-xs">
                  <thead className="border-b border-navy-900/10 bg-slatebg text-[11px] uppercase tracking-wider text-navy-600">
                    <tr>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Client Company</th>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Method</th>
                      <th className="px-4 py-3">Ref / Cheque / Bank</th>
                      <th className="px-4 py-3 text-right">Amount (AED)</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-900/5">
                    {filteredPayments.map((p) => (
                      <tr key={p.id} className="hover:bg-slatebg/50">
                        <td className="px-4 py-3 text-navy-600">{p.date}</td>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-navy-900">{p.clientName}</p>
                          {p.notes && <p className="text-[11px] text-navy-500">{p.notes}</p>}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                              p.recordType === 'Payment Received'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-gold-50 text-gold-800'
                            }`}
                          >
                            {p.recordType}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-medium text-navy-800">{p.paymentMethod}</td>
                        <td className="px-4 py-3 text-navy-700">
                          {p.referenceNo || '—'}
                          {p.bankName && <span className="block text-[11px] text-navy-500">{p.bankName}</span>}
                        </td>
                        <td
                          className={`px-4 py-3 text-right font-semibold ${
                            p.recordType === 'Payment Received' ? 'text-emerald-700' : 'text-navy-900'
                          }`}
                        >
                          {p.recordType === 'Payment Received' ? '+' : ''}
                          {p.amountAed.toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={p.status}
                            onChange={(e) =>
                              erp.updateClientPayment(p.id, { status: e.target.value as PaymentStatus })
                            }
                            className="rounded-full border border-navy-900/15 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900"
                          >
                            <option value="Cleared">Cleared</option>
                            <option value="Pending Clearance">Pending Clearance</option>
                            <option value="Bounced">Bounced</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              erp.deleteClientPayment(p.id);
                              onToast('Transaction deleted');
                            }}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                            aria-label="Delete transaction"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })()}

      {/* CANDIDATES (ATS) */}
      {tab === 'candidates' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, trade, passport, client..."
                className={`${inputCls} pl-9`}
              />
            </div>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="rounded-xl border border-navy-900/15 bg-slatebg px-3 py-2 text-xs font-semibold text-navy-900"
            >
              <option value="All">All Stages</option>
              {CANDIDATE_STAGES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                exportToCsv(
                  `saistone-candidates-${new Date().toISOString().slice(0, 10)}.csv`,
                  ['Name', 'Trade', 'Nationality', 'Passport', 'Phone', 'Client', 'Stage', 'Salary AED', 'Target Date'],
                  filteredCandidates.map((c) => [
                    c.fullName,
                    c.trade,
                    c.nationality,
                    c.passportNo,
                    c.phone,
                    c.clientAssigned,
                    c.stage,
                    c.salaryAed,
                    c.targetDate,
                  ])
                );
                onToast('Candidates exported to CSV');
              }}
              className="btn-outline-navy !px-3.5 !py-2 text-xs"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" /> CSV
            </button>
            <button
              type="button"
              onClick={() => setShowAddCandidate((p) => !p)}
              className="btn-gold !px-4 !py-2 text-xs"
            >
              <Plus className="h-3.5 w-3.5" /> Add Candidate
            </button>
          </div>

          {showAddCandidate && (
            <form
              onSubmit={handleAddCandidate}
              className="grid gap-3 rounded-2xl border border-gold-300 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4"
            >
              <div>
                <label className={labelCls}>Full Name *</label>
                <input required value={cName} onChange={(e) => setCName(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Trade / Role *</label>
                <input required value={cTrade} onChange={(e) => setCTrade(e.target.value)} placeholder="e.g. Electrician" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Nationality</label>
                <input value={cNationality} onChange={(e) => setCNationality(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Passport No.</label>
                <input value={cPassport} onChange={(e) => setCPassport(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Phone / WhatsApp</label>
                <input value={cPhone} onChange={(e) => setCPhone(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Client Assigned</label>
                <input list="erp-clients-list" value={cClient} onChange={(e) => setCClient(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Salary (AED)</label>
                <input type="number" value={cSalary} onChange={(e) => setCSalary(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Target Mobilization</label>
                <input type="date" value={cDate} onChange={(e) => setCDate(e.target.value)} className={inputCls} />
              </div>
              <div className="flex justify-end gap-2 sm:col-span-2 lg:col-span-4">
                <button type="button" onClick={() => setShowAddCandidate(false)} className="btn-outline-navy !py-2 text-xs">
                  Cancel
                </button>
                <button type="submit" className="btn-navy !py-2 text-xs">
                  Save Candidate
                </button>
              </div>
            </form>
          )}

          <datalist id="erp-clients-list">
            {clients.map((c) => (
              <option key={c.name} value={c.name} />
            ))}
          </datalist>

          {filteredCandidates.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-navy-900/20 bg-white p-10 text-center text-sm text-navy-600">
              No candidates match your filter. Add one above or promote a lead from the Leads Inbox.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-navy-900/10 bg-white shadow-sm">
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead className="border-b border-navy-900/10 bg-slatebg text-[11px] uppercase tracking-wider text-navy-600">
                  <tr>
                    <th className="px-4 py-3">Candidate</th>
                    <th className="px-4 py-3">Trade</th>
                    <th className="px-4 py-3">Nationality / Passport</th>
                    <th className="px-4 py-3">Client</th>
                    <th className="px-4 py-3">Salary (AED)</th>
                    <th className="px-4 py-3">Stage</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-900/5">
                  {filteredCandidates.map((c) => (
                    <tr key={c.id} className="hover:bg-slatebg/50">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-navy-900">{c.fullName}</p>
                        <p className="text-[11px] text-navy-500">{c.phone}</p>
                      </td>
                      <td className="px-4 py-3 font-medium text-navy-800">{c.trade}</td>
                      <td className="px-4 py-3 text-navy-700">
                        {c.nationality} {c.passportNo && `• ${c.passportNo}`}
                      </td>
                      <td className="px-4 py-3 text-navy-700">{c.clientAssigned || '—'}</td>
                      <td className="px-4 py-3 font-medium text-navy-900">
                        {c.salaryAed ? c.salaryAed.toLocaleString() : '—'}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={c.stage}
                          onChange={(e) =>
                            erp.updateCandidate(c.id, {
                              stage: e.target.value as CandidateStage,
                            })
                          }
                          className="rounded-full border border-navy-900/15 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900"
                        >
                          {CANDIDATE_STAGES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            erp.deleteCandidate(c.id);
                            onToast('Candidate removed');
                          }}
                          className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                          aria-label="Delete candidate"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* JOB ORDERS / DEMAND LETTERS */}
      {tab === 'orders' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search order no., client, positions..."
                className={`${inputCls} pl-9`}
              />
            </div>
            <select
              value={orderFilter}
              onChange={(e) => setOrderFilter(e.target.value)}
              className="rounded-xl border border-navy-900/15 bg-slatebg px-3 py-2 text-xs font-semibold text-navy-900"
            >
              <option value="All">All Statuses</option>
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowAddOrder((p) => !p)}
              className="btn-gold !px-4 !py-2 text-xs"
            >
              <Plus className="h-3.5 w-3.5" /> New Job Order
            </button>
          </div>

          {showAddOrder && (
            <form
              onSubmit={handleAddOrder}
              className="grid gap-3 rounded-2xl border border-gold-300 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4"
            >
              <div>
                <label className={labelCls}>Demand Letter No.</label>
                <input value={oNo} onChange={(e) => setONo(e.target.value)} placeholder="Auto-generated" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Client Company *</label>
                <input required list="erp-clients-list" value={oClient} onChange={(e) => setOClient(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Sector</label>
                <select value={oSector} onChange={(e) => setOSector(e.target.value)} className={inputCls}>
                  {services.map((s) => (
                    <option key={s.id} value={s.shortTitle}>
                      {s.shortTitle}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Source Country</label>
                <select value={oSource} onChange={(e) => setOSource(e.target.value)} className={inputCls}>
                  <option value="Nepal">Nepal</option>
                  <option value="India">India</option>
                  <option value="Nepal & India">Nepal &amp; India</option>
                  <option value="Local UAE">Local UAE</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Positions / Trades *</label>
                <input required value={oPositions} onChange={(e) => setOPositions(e.target.value)} placeholder="e.g. Masons, Carpenters, Electricians" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Headcount Required *</label>
                <input type="number" min="1" required value={oReq} onChange={(e) => setOReq(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Target Date</label>
                <input type="date" value={oDate} onChange={(e) => setODate(e.target.value)} className={inputCls} />
              </div>
              <div className="flex justify-end gap-2 sm:col-span-2 lg:col-span-4">
                <button type="button" onClick={() => setShowAddOrder(false)} className="btn-outline-navy !py-2 text-xs">
                  Cancel
                </button>
                <button type="submit" className="btn-navy !py-2 text-xs">
                  Create Job Order
                </button>
              </div>
            </form>
          )}

          {filteredOrders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-navy-900/20 bg-white p-10 text-center text-sm text-navy-600">
              No job orders found. Create your first Demand Letter above.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredOrders.map((ord) => {
                const pct = Math.min(
                  100,
                  Math.round((ord.headcountFilled / Math.max(ord.headcountRequired, 1)) * 100)
                );
                return (
                  <div
                    key={ord.id}
                    className="space-y-3 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="rounded-full bg-gold-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                          {ord.orderNo}
                        </span>
                        <h3 className="mt-1.5 font-display text-lg font-semibold text-navy-900">
                          {ord.clientName}
                        </h3>
                        <p className="text-xs text-navy-600">
                          {ord.sector} • Source: {ord.sourceCountry}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          erp.deleteJobOrder(ord.id);
                          onToast('Job order deleted');
                        }}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                        aria-label="Delete job order"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm font-medium text-navy-800">{ord.positions}</p>

                    <div className="flex items-center gap-3">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slatebg">
                        <div
                          className="h-full rounded-full bg-gold-500 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-navy-900">
                        {ord.headcountFilled}/{ord.headcountRequired} ({pct}%)
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-navy-900/10 pt-3">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-navy-600">Filled:</span>
                        <input
                          type="number"
                          min="0"
                          max={ord.headcountRequired}
                          value={ord.headcountFilled}
                          onChange={(e) =>
                            erp.updateJobOrder(ord.id, {
                              headcountFilled: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-16 rounded-lg border border-navy-900/15 bg-slatebg px-2 py-1 text-center font-semibold text-navy-900"
                        />
                      </div>
                      <select
                        value={ord.status}
                        onChange={(e) =>
                          erp.updateJobOrder(ord.id, {
                            status: e.target.value as JobOrderStatus,
                          })
                        }
                        className="rounded-full border border-navy-900/15 bg-slatebg px-3 py-1 text-xs font-semibold text-navy-900"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* INVOICES & BILLING (AED) */}
      {tab === 'invoices' && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                Total Billed
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-navy-900">
                AED {totalBilled.toLocaleString()}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                Collected
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-emerald-800">
                AED {totalCollected.toLocaleString()}
              </p>
            </div>
            <div className="rounded-2xl border border-gold-200 bg-gold-50/70 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                Pending / Overdue
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-gold-900">
                AED {totalPending.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-navy-900">
              Invoices ({erp.invoices.length})
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  exportToCsv(
                    `saistone-invoices-${new Date().toISOString().slice(0, 10)}.csv`,
                    ['Invoice No', 'Client', 'Order Ref', 'Workers', 'Amount AED', 'Issue Date', 'Due Date', 'Status'],
                    erp.invoices.map((i) => [
                      i.invoiceNo,
                      i.clientName,
                      i.orderRef,
                      i.workersPlaced,
                      i.amountAed,
                      i.issueDate,
                      i.dueDate,
                      i.status,
                    ])
                  );
                  onToast('Invoices exported to CSV');
                }}
                className="btn-outline-navy !px-3.5 !py-2 text-xs"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" /> CSV
              </button>
              <button
                type="button"
                onClick={() => setShowAddInvoice((p) => !p)}
                className="btn-gold !px-4 !py-2 text-xs"
              >
                <Plus className="h-3.5 w-3.5" /> New Invoice
              </button>
            </div>
          </div>

          {showAddInvoice && (
            <form
              onSubmit={handleAddInvoice}
              className="grid gap-3 rounded-2xl border border-gold-300 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4"
            >
              <div>
                <label className={labelCls}>Invoice No.</label>
                <input value={iNo} onChange={(e) => setINo(e.target.value)} placeholder="Auto-generated" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Client Company *</label>
                <input required list="erp-clients-list" value={iClient} onChange={(e) => setIClient(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Job Order Ref</label>
                <input value={iOrderRef} onChange={(e) => setIOrderRef(e.target.value)} placeholder="DL-2026-001" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Workers Placed</label>
                <input type="number" min="0" value={iWorkers} onChange={(e) => setIWorkers(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Amount (AED) *</label>
                <input type="number" min="1" required value={iAmount} onChange={(e) => setIAmount(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Due Date</label>
                <input type="date" value={iDueDate} onChange={(e) => setIDueDate(e.target.value)} className={inputCls} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Notes</label>
                <input value={iNotes} onChange={(e) => setINotes(e.target.value)} placeholder="Recruitment fee details..." className={inputCls} />
              </div>
              <div className="flex justify-end gap-2 sm:col-span-2 lg:col-span-4">
                <button type="button" onClick={() => setShowAddInvoice(false)} className="btn-outline-navy !py-2 text-xs">
                  Cancel
                </button>
                <button type="submit" className="btn-navy !py-2 text-xs">
                  Save Invoice
                </button>
              </div>
            </form>
          )}

          {erp.invoices.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-navy-900/20 bg-white p-10 text-center text-sm text-navy-600">
              No invoices created yet. Click <strong>New Invoice</strong> above.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-navy-900/10 bg-white shadow-sm">
              <table className="w-full min-w-[740px] text-left text-xs">
                <thead className="border-b border-navy-900/10 bg-slatebg text-[11px] uppercase tracking-wider text-navy-600">
                  <tr>
                    <th className="px-4 py-3">Invoice</th>
                    <th className="px-4 py-3">Client</th>
                    <th className="px-4 py-3">Workers</th>
                    <th className="px-4 py-3">Amount (AED)</th>
                    <th className="px-4 py-3">Due Date</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-900/5">
                  {erp.invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slatebg/50">
                      <td className="px-4 py-3 font-semibold text-navy-900">
                        {inv.invoiceNo}
                        {inv.orderRef && (
                          <span className="block text-[10px] font-normal text-navy-500">
                            Ref: {inv.orderRef}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-navy-800">{inv.clientName}</td>
                      <td className="px-4 py-3 text-navy-700">{inv.workersPlaced}</td>
                      <td className="px-4 py-3 font-semibold text-navy-900">
                        {inv.amountAed.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-navy-600">{inv.dueDate || '—'}</td>
                      <td className="px-4 py-3">
                        <select
                          value={inv.status}
                          onChange={(e) =>
                            erp.updateInvoice(inv.id, {
                              status: e.target.value as InvoiceStatus,
                            })
                          }
                          className="rounded-full border border-navy-900/15 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900"
                        >
                          {INVOICE_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          {inv.status !== 'Paid' && (
                            <button
                              type="button"
                              onClick={() => {
                                erp.updateInvoice(inv.id, { status: 'Paid' });
                                onToast(`${inv.invoiceNo} marked Paid`);
                              }}
                              title="Mark as Paid"
                              className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setPrintInvoice(inv)}
                            title="Print Invoice"
                            className="rounded-lg p-1.5 text-navy-700 hover:bg-slatebg"
                          >
                            <Printer className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              erp.deleteInvoice(inv.id);
                              onToast('Invoice deleted');
                            }}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                            aria-label="Delete invoice"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* INTERNAL STAFF MANAGEMENT */}
      {tab === 'staff' && (() => {
        const filteredStaff = erp.staff.filter((s) => {
          const matchBranch = branchFilter === 'All' || s.branch === branchFilter;
          const q = search.toLowerCase();
          const matchSearch =
            !q ||
            s.name.toLowerCase().includes(q) ||
            s.role.toLowerCase().includes(q) ||
            s.branch.toLowerCase().includes(q);
          return matchBranch && matchSearch;
        });
        const totalPayroll = erp.staff.reduce((sum, s) => sum + Number(s.salaryAed || 0), 0);
        const onLeaveCount = erp.staff.filter((s) => s.attendanceToday === 'Leave').length;
        const absentCount = erp.staff.filter((s) => s.attendanceToday === 'Absent').length;

        return (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">Total Staff</p>
              <p className="mt-1 font-display text-2xl font-semibold text-navy-900">{erp.staff.length}</p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">Present Today</p>
              <p className="mt-1 font-display text-2xl font-semibold text-emerald-800">{presentToday}</p>
            </div>
            <div className="rounded-2xl border border-gold-200 bg-gold-50/70 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">Leave / Absent</p>
              <p className="mt-1 font-display text-2xl font-semibold text-gold-900">
                {onLeaveCount} / {absentCount}
              </p>
            </div>
            <div className="rounded-2xl border border-navy-900/10 bg-navy-950 p-4 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">Monthly Payroll (AED)</p>
              <p className="mt-1 font-display text-2xl font-semibold">{totalPayroll.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-sm">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search staff name, role, branch..."
                className={`${inputCls} pl-9`}
              />
            </div>
            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="rounded-xl border border-navy-900/15 bg-slatebg px-3 py-2 text-xs font-semibold text-navy-900"
            >
              <option value="All">All Branches</option>
              <option value="Abu Dhabi, UAE">Abu Dhabi, UAE</option>
              <option value="Kathmandu, Nepal">Kathmandu, Nepal</option>
              <option value="India">India</option>
            </select>
            <button
              type="button"
              onClick={() => {
                exportToCsv(
                  `saistone-staff-${new Date().toISOString().slice(0, 10)}.csv`,
                  ['Name', 'Role', 'Branch', 'Phone', 'Email', 'Salary AED', 'Attendance'],
                  filteredStaff.map((s) => [
                    s.name,
                    s.role,
                    s.branch,
                    s.phone,
                    s.email,
                    s.salaryAed,
                    s.attendanceToday,
                  ])
                );
                onToast('Staff list exported to CSV');
              }}
              className="btn-outline-navy !px-3.5 !py-2 text-xs"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" /> CSV
            </button>
            <button
              type="button"
              onClick={() => {
                const currentMonth = new Date().toISOString().slice(0, 7);
                let paidCount = 0;
                erp.staff.forEach((stf) => {
                  if (stf.salaryAed <= 0) return;
                  const alreadyPaid = erp.transactions.some(
                    (t) =>
                      t.type === 'Expense' &&
                      t.category === 'Staff Salary' &&
                      t.date.startsWith(currentMonth) &&
                      t.reference === `SAL-${stf.id}`
                  );
                  if (!alreadyPaid) {
                    erp.addTransaction({
                      date: new Date().toISOString().slice(0, 10),
                      type: 'Expense',
                      category: 'Staff Salary',
                      description: `Monthly salary — ${stf.name} (${stf.role})`,
                      amountAed: stf.salaryAed,
                      reference: `SAL-${stf.id}`,
                    });
                    paidCount++;
                  }
                });
                if (paidCount > 0) {
                  onToast(`Logged ${paidCount} salary payment(s) to Revenue & Profit expenses`);
                } else {
                  onToast('Set salaries > 0 AED or all salaries are already paid this month');
                }
              }}
              className="btn-navy !px-3.5 !py-2 text-xs"
            >
              Pay All Salaries
            </button>
            <button
              type="button"
              onClick={() => setShowAddStaff((p) => !p)}
              className="btn-gold !px-4 !py-2 text-xs"
            >
              <Plus className="h-3.5 w-3.5" /> Add Staff
            </button>
          </div>

          {showAddStaff && (
            <form
              onSubmit={handleAddStaff}
              className="grid gap-3 rounded-2xl border border-gold-300 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-3"
            >
              <div>
                <label className={labelCls}>Full Name *</label>
                <input required value={sName} onChange={(e) => setSName(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Role *</label>
                <input required value={sRole} onChange={(e) => setSRole(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Branch</label>
                <select
                  value={sBranch}
                  onChange={(e) =>
                    setSBranch(e.target.value as 'Abu Dhabi, UAE' | 'Kathmandu, Nepal' | 'India')
                  }
                  className={inputCls}
                >
                  <option value="Abu Dhabi, UAE">Abu Dhabi, UAE</option>
                  <option value="Kathmandu, Nepal">Kathmandu, Nepal</option>
                  <option value="India">India</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Phone</label>
                <input value={sPhone} onChange={(e) => setSPhone(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Email</label>
                <input value={sEmail} onChange={(e) => setSEmail(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Monthly Salary (AED)</label>
                <input type="number" min="0" value={sSalary} onChange={(e) => setSSalary(e.target.value)} className={inputCls} />
              </div>
              <div className="flex justify-end gap-2 sm:col-span-2 lg:col-span-3">
                <button type="button" onClick={() => setShowAddStaff(false)} className="btn-outline-navy !py-2 text-xs">
                  Cancel
                </button>
                <button type="submit" className="btn-navy !py-2 text-xs">
                  Save Staff Member
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto rounded-2xl border border-navy-900/10 bg-white shadow-sm">
            <table className="w-full min-w-[820px] text-left text-xs">
              <thead className="border-b border-navy-900/10 bg-slatebg text-[11px] uppercase tracking-wider text-navy-600">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Branch</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Salary (AED)</th>
                  <th className="px-4 py-3">Attendance Today</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-900/5">
                {filteredStaff.map((stf) => {
                  const currentMonth = new Date().toISOString().slice(0, 7);
                  const isPaidThisMonth = erp.transactions.some(
                    (t) =>
                      t.type === 'Expense' &&
                      t.category === 'Staff Salary' &&
                      t.date.startsWith(currentMonth) &&
                      t.reference === `SAL-${stf.id}`
                  );
                  return (
                  <tr key={stf.id} className="hover:bg-slatebg/50">
                    <td className="px-4 py-3 font-semibold text-navy-900">{stf.name}</td>
                    <td className="px-4 py-3 text-navy-700">{stf.role}</td>
                    <td className="px-4 py-3 text-navy-700">{stf.branch}</td>
                    <td className="px-4 py-3 text-navy-600">
                      {stf.phone && <div>{stf.phone}</div>}
                      {stf.email && <div className="text-[11px]">{stf.email}</div>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="0"
                          value={stf.salaryAed}
                          onChange={(e) =>
                            erp.updateStaff(stf.id, {
                              salaryAed: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-24 rounded-lg border border-navy-900/15 bg-slatebg px-2 py-1 font-semibold text-navy-900"
                        />
                        {isPaidThisMonth ? (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            Paid
                          </span>
                        ) : (
                          stf.salaryAed > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                erp.addTransaction({
                                  date: new Date().toISOString().slice(0, 10),
                                  type: 'Expense',
                                  category: 'Staff Salary',
                                  description: `Monthly salary — ${stf.name} (${stf.role})`,
                                  amountAed: stf.salaryAed,
                                  reference: `SAL-${stf.id}`,
                                });
                                onToast(`Salary paid & logged for ${stf.name}`);
                              }}
                              className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[10px] font-semibold text-navy-950 hover:bg-gold-400"
                            >
                              Pay
                            </button>
                          )
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="inline-flex gap-1">
                        {(['Present', 'Leave', 'Absent'] as AttendanceStatus[]).map((status) => (
                          <button
                            key={status}
                            type="button"
                            onClick={() => erp.updateStaff(stf.id, { attendanceToday: status })}
                            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition ${
                              stf.attendanceToday === status
                                ? status === 'Present'
                                  ? 'bg-emerald-600 text-white'
                                  : status === 'Leave'
                                    ? 'bg-gold-500 text-navy-950'
                                    : 'bg-red-600 text-white'
                                : 'bg-slatebg text-navy-600 hover:bg-navy-100'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          erp.deleteStaff(stf.id);
                          onToast('Staff member removed');
                        }}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                        aria-label="Remove staff"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        );
      })()}

      {/* Printable Invoice Modal */}
      {printInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl">
            <div className="flex items-start justify-between border-b border-navy-900/10 pb-4">
              <div>
                <p className="font-display text-2xl font-semibold text-navy-900">
                  {siteInfo.brandName} HR Consultancy
                </p>
                <p className="text-xs text-navy-600">{siteInfo.legalName}</p>
                <p className="text-xs text-navy-500">{siteInfo.address}</p>
              </div>
              <button
                type="button"
                onClick={() => setPrintInvoice(null)}
                className="rounded-lg p-1.5 text-navy-500 hover:bg-slatebg"
                aria-label="Close invoice preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-navy-600">Invoice No.</span>
                <span className="font-semibold text-navy-900">{printInvoice.invoiceNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-navy-600">Client</span>
                <span className="font-semibold text-navy-900">{printInvoice.clientName}</span>
              </div>
              {printInvoice.orderRef && (
                <div className="flex justify-between">
                  <span className="text-navy-600">Job Order Ref</span>
                  <span className="font-medium text-navy-800">{printInvoice.orderRef}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-navy-600">Workers Placed</span>
                <span className="font-medium text-navy-800">{printInvoice.workersPlaced}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-navy-600">Issue / Due Date</span>
                <span className="font-medium text-navy-800">
                  {printInvoice.issueDate} / {printInvoice.dueDate || '—'}
                </span>
              </div>
              <div className="mt-4 flex justify-between border-t border-navy-900/10 pt-4 text-lg font-semibold">
                <span className="text-navy-900">Total Amount</span>
                <span className="text-gold-700">
                  AED {printInvoice.amountAed.toLocaleString()}
                </span>
              </div>
              {printInvoice.notes && (
                <p className="mt-2 rounded-xl bg-slatebg p-3 text-xs text-navy-700">
                  {printInvoice.notes}
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPrintInvoice(null)}
                className="btn-outline-navy !py-2 text-xs"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-gold !py-2 text-xs"
              >
                <Printer className="h-4 w-4" /> Print Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
