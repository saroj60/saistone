import { MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export function WhatsAppFloat() {
  const { siteInfo } = useSiteData();
  return (
    <a
      href={siteInfo.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SAI STONE HR Consultancy on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(31,168,85,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#199349] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1fa855] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
