import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type CandidateStage =
  | 'New'
  | 'Screening'
  | 'Trade Tested'
  | 'Interview'
  | 'Visa Process'
  | 'Deployed'
  | 'Rejected';

export type JobOrderStatus =
  | 'Open'
  | 'In Progress'
  | 'Partially Filled'
  | 'Completed'
  | 'On Hold';

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue';

export type AttendanceStatus = 'Present' | 'Leave' | 'Absent';

export type TransactionType = 'Revenue' | 'Expense';

export interface ErpTransaction {
  id: string;
  date: string;
  type: TransactionType;
  category: string;
  description: string;
  amountAed: number;
  reference: string;
}

export interface ErpCandidate {
  id: string;
  fullName: string;
  trade: string;
  nationality: string;
  passportNo: string;
  phone: string;
  clientAssigned: string;
  stage: CandidateStage;
  salaryAed: number;
  targetDate: string;
  notes: string;
  createdAt: string;
}

export interface ErpJobOrder {
  id: string;
  orderNo: string;
  clientName: string;
  sector: string;
  positions: string;
  headcountRequired: number;
  headcountFilled: number;
  sourceCountry: string;
  targetDate: string;
  status: JobOrderStatus;
  notes: string;
}

export interface ErpInvoice {
  id: string;
  invoiceNo: string;
  clientName: string;
  orderRef: string;
  workersPlaced: number;
  amountAed: number;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
  notes: string;
}

export interface ErpStaffMember {
  id: string;
  name: string;
  role: string;
  branch: 'Abu Dhabi, UAE' | 'Kathmandu, Nepal' | 'India';
  phone: string;
  email: string;
  salaryAed: number;
  attendanceToday: AttendanceStatus;
}

export type AccountType = 'Bank' | 'Cash' | 'Petty Cash' | 'Wallet';

export type PaymentMethod = 'Cash' | 'Cheque' | 'Online Transfer' | 'Bank Deposit';
export type PaymentRecordType = 'Payment Received' | 'Charge / Billed';
export type PaymentStatus = 'Cleared' | 'Pending Clearance' | 'Bounced';

export interface ErpClientPayment {
  id: string;
  date: string;
  clientName: string;
  recordType: PaymentRecordType;
  paymentMethod: PaymentMethod;
  amountAed: number;
  referenceNo: string;
  bankName: string;
  status: PaymentStatus;
  notes: string;
}

export interface ErpAccount {
  id: string;
  name: string;
  type: AccountType;
  currency: 'AED' | 'NPR' | 'INR' | 'USD';
  bankName: string;
  accountNo: string;
  balance: number;
  notes: string;
}

export interface ErpState {
  candidates: ErpCandidate[];
  jobOrders: ErpJobOrder[];
  invoices: ErpInvoice[];
  staff: ErpStaffMember[];
  transactions: ErpTransaction[];
  accounts: ErpAccount[];
  clientPayments: ErpClientPayment[];
}

const ERP_STORAGE_KEY = 'saistone_erp_data_v1';

function getDefaultErpState(): ErpState {
  return {
    candidates: [],
    jobOrders: [],
    invoices: [],
    transactions: [],
    clientPayments: [],
    accounts: [
      {
        id: 'acc-1',
        name: 'Abu Dhabi Operating Bank',
        type: 'Bank',
        currency: 'AED',
        bankName: 'UAE Business Bank',
        accountNo: '',
        balance: 0,
        notes: 'Primary corporate AED account',
      },
      {
        id: 'acc-2',
        name: 'Abu Dhabi Petty Cash',
        type: 'Petty Cash',
        currency: 'AED',
        bankName: 'Electra Street HQ',
        accountNo: '',
        balance: 0,
        notes: 'Daily office expenses',
      },
      {
        id: 'acc-3',
        name: 'Kathmandu Office Account',
        type: 'Bank',
        currency: 'NPR',
        bankName: 'Nepal Partner Bank',
        accountNo: '',
        balance: 0,
        notes: 'Nepal sourcing & ZIA operations',
      },
    ],
    staff: [
      {
        id: 'stf-1',
        name: 'Indrajit Kumar Yadav',
        role: 'Chairman & ZIA Representative',
        branch: 'Abu Dhabi, UAE',
        phone: '+971 56 949 3770',
        email: 'indrajit@saistoneconsultancy.com',
        salaryAed: 0,
        attendanceToday: 'Present',
      },
      {
        id: 'stf-2',
        name: 'Kamal Kumar Yadav',
        role: 'Managing Director (Nepal)',
        branch: 'Kathmandu, Nepal',
        phone: '+977 9822770177',
        email: 'info@saistoneconsultancy.com',
        salaryAed: 0,
        attendanceToday: 'Present',
      },
      {
        id: 'stf-3',
        name: 'Ranjit Kumar Yadav',
        role: 'Managing Director (India)',
        branch: 'India',
        phone: '',
        email: 'info@saistoneconsultancy.com',
        salaryAed: 0,
        attendanceToday: 'Present',
      },
      {
        id: 'stf-4',
        name: 'Dr. Dev K. Dangol',
        role: 'General Manager',
        branch: 'Abu Dhabi, UAE',
        phone: '+971 56 190 0769',
        email: 'info@saistoneconsultancy.com',
        salaryAed: 0,
        attendanceToday: 'Present',
      },
      {
        id: 'stf-5',
        name: 'Monika Khadka',
        role: 'Office Manager',
        branch: 'Abu Dhabi, UAE',
        phone: '',
        email: 'info@saistoneconsultancy.com',
        salaryAed: 0,
        attendanceToday: 'Present',
      },
    ],
  };
}

function loadErpState(): ErpState {
  try {
    const raw = localStorage.getItem(ERP_STORAGE_KEY);
    if (!raw) return getDefaultErpState();
    const parsed = JSON.parse(raw) as Partial<ErpState>;
    const defaults = getDefaultErpState();
    return {
      candidates: Array.isArray(parsed.candidates) ? parsed.candidates : defaults.candidates,
      jobOrders: Array.isArray(parsed.jobOrders) ? parsed.jobOrders : defaults.jobOrders,
      invoices: Array.isArray(parsed.invoices) ? parsed.invoices : defaults.invoices,
      staff: Array.isArray(parsed.staff) ? parsed.staff : defaults.staff,
      transactions: Array.isArray(parsed.transactions)
        ? parsed.transactions
        : defaults.transactions,
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : defaults.accounts,
      clientPayments: Array.isArray(parsed.clientPayments)
        ? parsed.clientPayments
        : defaults.clientPayments,
    };
  } catch {
    return getDefaultErpState();
  }
}

interface ErpContextValue extends ErpState {
  addCandidate: (c: Omit<ErpCandidate, 'id' | 'createdAt'>) => void;
  updateCandidate: (id: string, patch: Partial<ErpCandidate>) => void;
  deleteCandidate: (id: string) => void;

  addJobOrder: (j: Omit<ErpJobOrder, 'id'>) => void;
  updateJobOrder: (id: string, patch: Partial<ErpJobOrder>) => void;
  deleteJobOrder: (id: string) => void;

  addInvoice: (inv: Omit<ErpInvoice, 'id'>) => void;
  updateInvoice: (id: string, patch: Partial<ErpInvoice>) => void;
  deleteInvoice: (id: string) => void;

  addStaff: (s: Omit<ErpStaffMember, 'id'>) => void;
  updateStaff: (id: string, patch: Partial<ErpStaffMember>) => void;
  deleteStaff: (id: string) => void;

  addTransaction: (t: Omit<ErpTransaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;

  addAccount: (a: Omit<ErpAccount, 'id'>) => void;
  updateAccount: (id: string, patch: Partial<ErpAccount>) => void;
  deleteAccount: (id: string) => void;

  addClientPayment: (p: Omit<ErpClientPayment, 'id'>) => void;
  updateClientPayment: (id: string, patch: Partial<ErpClientPayment>) => void;
  deleteClientPayment: (id: string) => void;

  exportErpJson: () => string;
  importErpJson: (raw: string) => { ok: boolean; error?: string };
  resetErp: () => void;
}

const ErpContext = createContext<ErpContextValue | null>(null);

export function ErpProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ErpState>(() => loadErpState());

  useEffect(() => {
    try {
      localStorage.setItem(ERP_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const value = useMemo<ErpContextValue>(
    () => ({
      ...state,
      addCandidate: (c) =>
        setState((prev) => ({
          ...prev,
          candidates: [
            {
              ...c,
              id: `cnd-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
              createdAt: new Date().toISOString(),
            },
            ...prev.candidates,
          ],
        })),
      updateCandidate: (id, patch) =>
        setState((prev) => ({
          ...prev,
          candidates: prev.candidates.map((item) =>
            item.id === id ? { ...item, ...patch } : item
          ),
        })),
      deleteCandidate: (id) =>
        setState((prev) => ({
          ...prev,
          candidates: prev.candidates.filter((item) => item.id !== id),
        })),

      addJobOrder: (j) =>
        setState((prev) => ({
          ...prev,
          jobOrders: [
            {
              ...j,
              id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
            },
            ...prev.jobOrders,
          ],
        })),
      updateJobOrder: (id, patch) =>
        setState((prev) => ({
          ...prev,
          jobOrders: prev.jobOrders.map((item) =>
            item.id === id ? { ...item, ...patch } : item
          ),
        })),
      deleteJobOrder: (id) =>
        setState((prev) => ({
          ...prev,
          jobOrders: prev.jobOrders.filter((item) => item.id !== id),
        })),

      addInvoice: (inv) =>
        setState((prev) => ({
          ...prev,
          invoices: [
            {
              ...inv,
              id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
            },
            ...prev.invoices,
          ],
        })),
      updateInvoice: (id, patch) =>
        setState((prev) => ({
          ...prev,
          invoices: prev.invoices.map((item) =>
            item.id === id ? { ...item, ...patch } : item
          ),
        })),
      deleteInvoice: (id) =>
        setState((prev) => ({
          ...prev,
          invoices: prev.invoices.filter((item) => item.id !== id),
        })),

      addStaff: (s) =>
        setState((prev) => ({
          ...prev,
          staff: [
            ...prev.staff,
            { ...s, id: `stf-${Date.now()}-${Math.random().toString(36).slice(2, 5)}` },
          ],
        })),
      updateStaff: (id, patch) =>
        setState((prev) => ({
          ...prev,
          staff: prev.staff.map((item) => (item.id === id ? { ...item, ...patch } : item)),
        })),
      deleteStaff: (id) =>
        setState((prev) => ({
          ...prev,
          staff: prev.staff.filter((item) => item.id !== id),
        })),

      addTransaction: (t) =>
        setState((prev) => ({
          ...prev,
          transactions: [
            { ...t, id: `txn-${Date.now()}-${Math.random().toString(36).slice(2, 5)}` },
            ...prev.transactions,
          ],
        })),
      deleteTransaction: (id) =>
        setState((prev) => ({
          ...prev,
          transactions: prev.transactions.filter((item) => item.id !== id),
        })),

      addAccount: (a) =>
        setState((prev) => ({
          ...prev,
          accounts: [
            ...prev.accounts,
            { ...a, id: `acc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}` },
          ],
        })),
      updateAccount: (id, patch) =>
        setState((prev) => ({
          ...prev,
          accounts: prev.accounts.map((item) =>
            item.id === id ? { ...item, ...patch } : item
          ),
        })),
      deleteAccount: (id) =>
        setState((prev) => ({
          ...prev,
          accounts: prev.accounts.filter((item) => item.id !== id),
        })),

      addClientPayment: (p) =>
        setState((prev) => ({
          ...prev,
          clientPayments: [
            { ...p, id: `pay-${Date.now()}-${Math.random().toString(36).slice(2, 5)}` },
            ...prev.clientPayments,
          ],
        })),
      updateClientPayment: (id, patch) =>
        setState((prev) => ({
          ...prev,
          clientPayments: prev.clientPayments.map((item) =>
            item.id === id ? { ...item, ...patch } : item
          ),
        })),
      deleteClientPayment: (id) =>
        setState((prev) => ({
          ...prev,
          clientPayments: prev.clientPayments.filter((item) => item.id !== id),
        })),

      exportErpJson: () => JSON.stringify(state, null, 2),
      importErpJson: (raw) => {
        try {
          const parsed = JSON.parse(raw) as Partial<ErpState>;
          const defaults = getDefaultErpState();
          setState({
            candidates: Array.isArray(parsed.candidates)
              ? parsed.candidates
              : defaults.candidates,
            jobOrders: Array.isArray(parsed.jobOrders) ? parsed.jobOrders : defaults.jobOrders,
            invoices: Array.isArray(parsed.invoices) ? parsed.invoices : defaults.invoices,
            staff: Array.isArray(parsed.staff) ? parsed.staff : defaults.staff,
            transactions: Array.isArray(parsed.transactions)
              ? parsed.transactions
              : defaults.transactions,
            accounts: Array.isArray(parsed.accounts) ? parsed.accounts : defaults.accounts,
            clientPayments: Array.isArray(parsed.clientPayments)
              ? parsed.clientPayments
              : defaults.clientPayments,
          });
          return { ok: true };
        } catch {
          return { ok: false, error: 'Invalid ERP JSON backup file.' };
        }
      },
      resetErp: () => {
        setState(getDefaultErpState());
        try {
          localStorage.removeItem(ERP_STORAGE_KEY);
        } catch {
          // ignore
        }
      },
    }),
    [state]
  );

  return <ErpContext.Provider value={value}>{children}</ErpContext.Provider>;
}

export function useErp() {
  const ctx = useContext(ErpContext);
  if (!ctx) {
    throw new Error('useErp must be used inside ErpProvider');
  }
  return ctx;
}
