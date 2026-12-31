import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface PageSEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
}

const SITE_URL = 'https://saistoneconsultancy.com';
const DEFAULT_IMAGE = '/images/hero-abu-dhabi.jpg';

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function PageSEO({
  title,
  description,
  keywords,
  image = DEFAULT_IMAGE,
  breadcrumbs,
  serviceSchema,
}: PageSEOProps) {
  const { pathname } = useLocation();
  const fullTitle = `${title} | SAI STONE HR Consultancy`;
  const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  useEffect(() => {
    document.title = fullTitle;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    if (keywords) {
      upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);

    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

    // Dynamic BreadcrumbList + Service structured data
    const schemaId = 'dynamic-page-jsonld';
    const existing = document.getElementById(schemaId);
    if (existing) existing.remove();

    const graph: Record<string, unknown>[] = [];
    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${SITE_URL}${item.path}`,
        })),
      });
    }
    if (serviceSchema) {
      graph.push({
        '@type': 'Service',
        name: serviceSchema.name,
        description: serviceSchema.description,
        serviceType: serviceSchema.serviceType,
        url: canonicalUrl,
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
        areaServed: [
          { '@type': 'City', name: 'Dubai' },
          { '@type': 'City', name: 'Abu Dhabi' },
          { '@type': 'City', name: 'Al Ain' },
          { '@type': 'Country', name: 'United Arab Emirates' },
          { '@type': 'Place', name: 'MENA Region' },
        ],
      });
    }

    if (graph.length > 0) {
      const script = document.createElement('script');
      script.id = schemaId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      document.head.appendChild(script);
    }

    return () => {
      const node = document.getElementById(schemaId);
      if (node) node.remove();
    };
  }, [fullTitle, description, keywords, canonicalUrl, imageUrl, breadcrumbs, serviceSchema]);

  return null;
}
