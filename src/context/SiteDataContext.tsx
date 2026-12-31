import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  CANDIDATE_DOCUMENTS,
  CLIENTS,
  EMPLOYER_DOCUMENTS,
  ENGAGEMENT_MODELS,
  FAQS,
  INTERNSHIP_BENEFITS,
  INTERNSHIP_DOCUMENTS,
  LEADERSHIP,
  SERVICES,
  SITE_INFO,
  WHY_CHOOSE_POINTS,
  ZIA_PARTNER,
  type ClientCompany,
  type LeaderMember,
  type ServiceSector,
} from '../data/siteData';

export interface SiteInfoData {
  brandName: string;
  subtitle: string;
  legalName: string;
  tagline: string;
  badge: string;
  address: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
  brochureUrl: string;
  phones: { label: string; value: string; href: string }[];
  whatsappUrl: string;
  emails: { label: string; value: string; href: string }[];
  chairmanLinkedIn: string;
  officeHours: string;
  leadNotificationEmail?: string;
  customFormEndpoint?: string;
}

export type LeadType = 'employer' | 'candidate' | 'internship' | 'contact';
export type LeadStatus = 'New' | 'Contacted' | 'Closed';

export interface LeadRecord {
  id: string;
  createdAt: string;
  type: LeadType;
  status: LeadStatus;
  name: string;
  email: string;
  phone: string;
  summary: string;
  fields: Record<string, string>;
  cvFileName?: string;
}

export interface ZiaPartnerData {
  name: string;
  location: string;
  logo: string;
}

export interface WhyChooseItem {
  title: string;
  desc: string;
}

export interface EngagementModelItem {
  title: string;
  badge: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface InternshipBenefitsData {
  students: string[];
  institutions: string[];
  hotels: string[];
}

export interface SiteContentState {
  siteInfo: SiteInfoData;
  ziaPartner: ZiaPartnerData;
  services: ServiceSector[];
  clients: ClientCompany[];
  leadership: LeaderMember[];
  whyChoosePoints: WhyChooseItem[];
  engagementModels: EngagementModelItem[];
  employerDocuments: string[];
  candidateDocuments: string[];
  internshipDocuments: string[];
  internshipBenefits: InternshipBenefitsData;
  faqs: FaqItem[];
}

interface AdminCredentials {
  username: string;
  password: string;
}

const DATA_STORAGE_KEY = 'saistone_cms_data_v1';
const AUTH_STORAGE_KEY = 'saistone_admin_session_v1';
const CREDS_STORAGE_KEY = 'saistone_admin_creds_v2';
const LEADS_STORAGE_KEY = 'saistone_leads_inbox_v1';

const DEFAULT_CREDENTIALS: AdminCredentials = {
  username: 'info@saistoneconsultancy.com',
  password: 'saistoneconsultancy@@2027',
};

export function getDefaultSiteContent(): SiteContentState {
  return {
    siteInfo: structuredClone(SITE_INFO),
    ziaPartner: structuredClone(ZIA_PARTNER),
    services: structuredClone(SERVICES),
    clients: structuredClone(CLIENTS),
    leadership: structuredClone(LEADERSHIP),
    whyChoosePoints: structuredClone(WHY_CHOOSE_POINTS),
    engagementModels: structuredClone(ENGAGEMENT_MODELS),
    employerDocuments: [...EMPLOYER_DOCUMENTS],
    candidateDocuments: [...CANDIDATE_DOCUMENTS],
    internshipDocuments: [...INTERNSHIP_DOCUMENTS],
    internshipBenefits: structuredClone(INTERNSHIP_BENEFITS),
    faqs: structuredClone(FAQS),
  };
}

function loadStoredContent(): SiteContentState {
  try {
    const raw = localStorage.getItem(DATA_STORAGE_KEY);
    if (!raw) return getDefaultSiteContent();
    const parsed = JSON.parse(raw) as Partial<SiteContentState>;
    const defaults = getDefaultSiteContent();
    return {
      siteInfo: parsed.siteInfo ? { ...defaults.siteInfo, ...parsed.siteInfo } : defaults.siteInfo,
      ziaPartner: parsed.ziaPartner
        ? { ...defaults.ziaPartner, ...parsed.ziaPartner }
        : defaults.ziaPartner,
      services: Array.isArray(parsed.services) ? parsed.services : defaults.services,
      clients: Array.isArray(parsed.clients) ? parsed.clients : defaults.clients,
      leadership: Array.isArray(parsed.leadership)
        ? parsed.leadership.map((member) => {
            if (member.photo) return member;
            const def = defaults.leadership.find((d) => d.name === member.name);
            return def?.photo ? { ...member, photo: def.photo } : member;
          })
        : defaults.leadership,
      whyChoosePoints: Array.isArray(parsed.whyChoosePoints)
        ? parsed.whyChoosePoints
        : defaults.whyChoosePoints,
      engagementModels: Array.isArray(parsed.engagementModels)
        ? parsed.engagementModels
        : defaults.engagementModels,
      employerDocuments: Array.isArray(parsed.employerDocuments)
        ? parsed.employerDocuments
        : defaults.employerDocuments,
      candidateDocuments: Array.isArray(parsed.candidateDocuments)
        ? parsed.candidateDocuments
        : defaults.candidateDocuments,
      internshipDocuments: Array.isArray(parsed.internshipDocuments)
        ? parsed.internshipDocuments
        : defaults.internshipDocuments,
      internshipBenefits: parsed.internshipBenefits
        ? {
            students: Array.isArray(parsed.internshipBenefits.students)
              ? parsed.internshipBenefits.students
              : defaults.internshipBenefits.students,
            institutions: Array.isArray(parsed.internshipBenefits.institutions)
              ? parsed.internshipBenefits.institutions
              : defaults.internshipBenefits.institutions,
            hotels: Array.isArray(parsed.internshipBenefits.hotels)
              ? parsed.internshipBenefits.hotels
              : defaults.internshipBenefits.hotels,
          }
        : defaults.internshipBenefits,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : defaults.faqs,
    };
  } catch {
    return getDefaultSiteContent();
  }
}

function loadStoredCredentials(): AdminCredentials {
  try {
    const raw = localStorage.getItem(CREDS_STORAGE_KEY);
    if (!raw) return DEFAULT_CREDENTIALS;
    const parsed = JSON.parse(raw) as Partial<AdminCredentials>;
    if (parsed.username && parsed.password) {
      return { username: parsed.username, password: parsed.password };
    }
    return DEFAULT_CREDENTIALS;
  } catch {
    return DEFAULT_CREDENTIALS;
  }
}

function loadStoredLeads(): LeadRecord[] {
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface SiteDataContextValue extends SiteContentState {
  isAuthenticated: boolean;
  adminUsername: string;
  leads: LeadRecord[];
  addLead: (lead: Omit<LeadRecord, 'id' | 'createdAt' | 'status'>) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  deleteLead: (id: string) => void;
  clearLeads: () => void;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  updateCredentials: (username: string, password: string) => void;
  updateSiteInfo: (info: SiteInfoData) => void;
  updateZiaPartner: (partner: ZiaPartnerData) => void;
  setServices: (services: ServiceSector[]) => void;
  setClients: (clients: ClientCompany[]) => void;
  setLeadership: (leadership: LeaderMember[]) => void;
  setWhyChoosePoints: (points: WhyChooseItem[]) => void;
  setEngagementModels: (models: EngagementModelItem[]) => void;
  setEmployerDocuments: (docs: string[]) => void;
  setCandidateDocuments: (docs: string[]) => void;
  setInternshipDocuments: (docs: string[]) => void;
  setInternshipBenefits: (benefits: InternshipBenefitsData) => void;
  setFaqs: (faqs: FaqItem[]) => void;
  resetAllData: () => void;
  importAllData: (jsonText: string) => { ok: boolean; error?: string };
  exportAllData: () => string;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContentState>(() => loadStoredContent());
  const [credentials, setCredentials] = useState<AdminCredentials>(() => loadStoredCredentials());
  const [leads, setLeads] = useState<LeadRecord[]>(() => loadStoredLeads());
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(content));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [content]);

  useEffect(() => {
    try {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [leads]);

  const value = useMemo<SiteDataContextValue>(
    () => ({
      ...content,
      isAuthenticated,
      adminUsername: credentials.username,
      leads,
      addLead: (lead) => {
        const record: LeadRecord = {
          ...lead,
          id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          createdAt: new Date().toISOString(),
          status: 'New',
        };
        setLeads((prev) => [record, ...prev]);
      },
      updateLeadStatus: (id, status) => {
        setLeads((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
      },
      deleteLead: (id) => {
        setLeads((prev) => prev.filter((item) => item.id !== id));
      },
      clearLeads: () => setLeads([]),
      login: (username: string, password: string) => {
        const ok =
          username.trim() === credentials.username && password === credentials.password;
        if (ok) {
          setIsAuthenticated(true);
          try {
            sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
          } catch {
            // ignore
          }
        }
        return ok;
      },
      logout: () => {
        setIsAuthenticated(false);
        try {
          sessionStorage.removeItem(AUTH_STORAGE_KEY);
        } catch {
          // ignore
        }
      },
      updateCredentials: (username: string, password: string) => {
        const next = { username: username.trim(), password };
        setCredentials(next);
        try {
          localStorage.setItem(CREDS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
      },
      updateSiteInfo: (siteInfo) => setContent((prev) => ({ ...prev, siteInfo })),
      updateZiaPartner: (ziaPartner) => setContent((prev) => ({ ...prev, ziaPartner })),
      setServices: (services) => setContent((prev) => ({ ...prev, services })),
      setClients: (clients) => setContent((prev) => ({ ...prev, clients })),
      setLeadership: (leadership) => setContent((prev) => ({ ...prev, leadership })),
      setWhyChoosePoints: (whyChoosePoints) =>
        setContent((prev) => ({ ...prev, whyChoosePoints })),
      setEngagementModels: (engagementModels) =>
        setContent((prev) => ({ ...prev, engagementModels })),
      setEmployerDocuments: (employerDocuments) =>
        setContent((prev) => ({ ...prev, employerDocuments })),
      setCandidateDocuments: (candidateDocuments) =>
        setContent((prev) => ({ ...prev, candidateDocuments })),
      setInternshipDocuments: (internshipDocuments) =>
        setContent((prev) => ({ ...prev, internshipDocuments })),
      setInternshipBenefits: (internshipBenefits) =>
        setContent((prev) => ({ ...prev, internshipBenefits })),
      setFaqs: (faqs) => setContent((prev) => ({ ...prev, faqs })),
      resetAllData: () => {
        const defaults = getDefaultSiteContent();
        setContent(defaults);
        try {
          localStorage.removeItem(DATA_STORAGE_KEY);
        } catch {
          // ignore
        }
      },
      exportAllData: () => JSON.stringify(content, null, 2),
      importAllData: (jsonText: string) => {
        try {
          const parsed = JSON.parse(jsonText) as Partial<SiteContentState>;
          const defaults = getDefaultSiteContent();
          const merged: SiteContentState = {
            siteInfo: parsed.siteInfo
              ? { ...defaults.siteInfo, ...parsed.siteInfo }
              : defaults.siteInfo,
            ziaPartner: parsed.ziaPartner
              ? { ...defaults.ziaPartner, ...parsed.ziaPartner }
              : defaults.ziaPartner,
            services: Array.isArray(parsed.services) ? parsed.services : defaults.services,
            clients: Array.isArray(parsed.clients) ? parsed.clients : defaults.clients,
            leadership: Array.isArray(parsed.leadership)
              ? parsed.leadership
              : defaults.leadership,
            whyChoosePoints: Array.isArray(parsed.whyChoosePoints)
              ? parsed.whyChoosePoints
              : defaults.whyChoosePoints,
            engagementModels: Array.isArray(parsed.engagementModels)
              ? parsed.engagementModels
              : defaults.engagementModels,
            employerDocuments: Array.isArray(parsed.employerDocuments)
              ? parsed.employerDocuments
              : defaults.employerDocuments,
            candidateDocuments: Array.isArray(parsed.candidateDocuments)
              ? parsed.candidateDocuments
              : defaults.candidateDocuments,
            internshipDocuments: Array.isArray(parsed.internshipDocuments)
              ? parsed.internshipDocuments
              : defaults.internshipDocuments,
            internshipBenefits: parsed.internshipBenefits
              ? {
                  students: Array.isArray(parsed.internshipBenefits.students)
                    ? parsed.internshipBenefits.students
                    : defaults.internshipBenefits.students,
                  institutions: Array.isArray(parsed.internshipBenefits.institutions)
                    ? parsed.internshipBenefits.institutions
                    : defaults.internshipBenefits.institutions,
                  hotels: Array.isArray(parsed.internshipBenefits.hotels)
                    ? parsed.internshipBenefits.hotels
                    : defaults.internshipBenefits.hotels,
                }
              : defaults.internshipBenefits,
            faqs: Array.isArray(parsed.faqs) ? parsed.faqs : defaults.faqs,
          };
          setContent(merged);
          return { ok: true };
        } catch {
          return { ok: false, error: 'Invalid JSON file. Please upload a valid backup.' };
        }
      },
    }),
    [content, credentials, isAuthenticated, leads]
  );

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
