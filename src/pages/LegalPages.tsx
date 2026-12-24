import { PageHero } from '../components/PageHero';
import { PageSEO } from '../components/PageSEO';
import { useSiteData } from '../context/SiteDataContext';

export function PrivacyPolicyPage() {
  const { siteInfo: SITE_INFO } = useSiteData();
  return (
    <div className="bg-white">
      <PageSEO
        title="Privacy Policy"
        description={`Privacy policy and data protection practices for ${SITE_INFO.legalName}.`}
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle={`How ${SITE_INFO.legalName} collects, protects, and handles inquiry and candidate information.`}
      />
      <section className="py-16 lg:py-20">
        <div className="container-x max-w-3xl space-y-6 text-sm leading-relaxed text-navy-700/90 sm:text-base">
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit a staffing, candidate, or internship inquiry through our website, we
              may collect your name, email address, phone/WhatsApp number, organization or
              academic institution, and the details included in your message.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">2. How We Use Information</h2>
            <p className="mt-2">
              Information is used solely to respond to your inquiry, coordinate recruitment or
              hospitality internship placements, provide HR consulting services, and fulfill legal
              and regulatory obligations in the UAE and partner jurisdictions.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">3. Data Protection & Contact</h2>
            <p className="mt-2">
              We do not sell personal data to third parties. For privacy requests or data updates,
              please contact{' '}
              <a
                href="mailto:info@saistoneconsultancy.com"
                className="font-semibold text-gold-600 hover:underline"
              >
                info@saistoneconsultancy.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  const { siteInfo: SITE_INFO } = useSiteData();
  return (
    <div className="bg-white">
      <PageSEO
        title="Terms of Service"
        description={`Terms of service governing the use of the ${SITE_INFO.legalName} website and inquiry services.`}
      />
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        subtitle={`Terms governing the use of the ${SITE_INFO.legalName} website and inquiry services.`}
      />
      <section className="py-16 lg:py-20">
        <div className="container-x max-w-3xl space-y-6 text-sm leading-relaxed text-navy-700/90 sm:text-base">
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">1. Website Use</h2>
            <p className="mt-2">
              This website provides corporate information regarding the HR consultancy,
              recruitment, and BHM/DHM internship placement services offered by{' '}
              {SITE_INFO.legalName}. Content is provided for general informational purposes.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">2. Service Agreements</h2>
            <p className="mt-2">
              All workforce deployments, recruitment fees, and internship placements are governed
              by formal written agreements executed between authorized representatives of SAI
              STONE HR Consultancy and the respective client or partner institution.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">3. Contact</h2>
            <p className="mt-2">
              For questions regarding these terms, reach us at {SITE_INFO.address} or{' '}
              <a
                href="mailto:info@saistoneconsultancy.com"
                className="font-semibold text-gold-600 hover:underline"
              >
                info@saistoneconsultancy.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
