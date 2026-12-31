import { useLayoutEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { MobileActionBar } from './components/MobileActionBar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { InternshipPage } from './pages/InternshipPage';
import { ClientsPage } from './pages/ClientsPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { AdminPage } from './pages/AdminPage';
import { HireTalentPage } from './pages/HireTalentPage';
import { CareersPage } from './pages/CareersPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ServiceLandingPage } from './pages/ServiceLandingPage';
import { CompanyProfilePage } from './pages/CompanyProfilePage';
import { SiteDataProvider } from './context/SiteDataContext';
import { ErpProvider } from './context/ErpContext';

function ScrollToTop() {
  const { pathname, hash, search } = useLocation();
  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      const raf = window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [pathname, search, hash]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isStandalone = pathname === '/admin' || pathname === '/company-profile';

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {!isStandalone && <Header />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/hire-talent" element={<HireTalentPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/internship" element={<InternshipPage />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/leadership" element={<LeadershipPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/company-profile" element={<CompanyProfilePage />} />
          <Route
            path="/recruitment-agency-dubai"
            element={<ServiceLandingPage slug="recruitment-agency-dubai" />}
          />
          <Route
            path="/manpower-supply-dubai"
            element={<ServiceLandingPage slug="manpower-supply-dubai" />}
          />
          <Route
            path="/hr-consultancy-abu-dhabi"
            element={<ServiceLandingPage slug="hr-consultancy-abu-dhabi" />}
          />
          <Route
            path="/recruitment-agency-abu-dhabi"
            element={<ServiceLandingPage slug="recruitment-agency-abu-dhabi" />}
          />
          <Route
            path="/manpower-recruitment-uae"
            element={<ServiceLandingPage slug="manpower-recruitment-uae" />}
          />
          <Route
            path="/overseas-recruitment-agency"
            element={<ServiceLandingPage slug="overseas-recruitment-agency" />}
          />
          <Route
            path="/hospitality-recruitment-uae"
            element={<ServiceLandingPage slug="hospitality-recruitment-uae" />}
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      {!isStandalone && <Footer />}
      {!isStandalone && <WhatsAppFloat />}
      {!isStandalone && <MobileActionBar />}
    </div>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <ErpProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AppShell />
        </BrowserRouter>
      </ErpProvider>
    </SiteDataProvider>
  );
}
