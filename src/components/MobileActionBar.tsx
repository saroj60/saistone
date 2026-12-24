import { Link } from 'react-router-dom';
import { Briefcase, MessageCircle, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export function MobileActionBar() {
  const { siteInfo } = useSiteData();
  const primaryPhone = siteInfo.phones[0]?.href || 'tel:+971569493770';

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-900/15 bg-white/95 px-3 py-2.5 shadow-[0_-8px_28px_-12px_rgba(9,26,42,0.28)] backdrop-blur-lg md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={primaryPhone}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-navy-900/15 bg-slatebg py-3 text-xs font-semibold text-navy-900 active:bg-navy-100"
        >
          <Phone className="h-4 w-4 text-gold-600" />
          Call
        </a>
        <a
          href={siteInfo.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#1fa855] py-3 text-xs font-semibold text-white active:bg-[#199349]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <Link
          to="/hire-talent"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-navy-900 py-3 text-xs font-semibold text-gold-300 active:bg-navy-800"
        >
          <Briefcase className="h-4 w-4" />
          Hire Talent
        </Link>
      </div>
    </div>
  );
}
