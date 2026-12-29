import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export const FloatingUtilities: React.FC = () => {
  const { contactLinks } = useSiteData();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`w-11 h-11 inline-flex items-center justify-center bg-[#FDFCF8] text-[#123D29] border border-[#B99A62]/60 hover:border-[#B99A62] rounded-full shadow-[0_8px_22px_-8px_rgba(18,61,41,0.28)] cursor-pointer transition-all duration-300 ${
          showTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" strokeWidth={1.7} />
      </button>

      <a
        href={contactLinks.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Heritage Garden Resort"
        className="w-12 h-12 inline-flex items-center justify-center bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] border border-[#B99A62] rounded-full shadow-[0_10px_26px_-8px_rgba(18,61,41,0.42)] transition-transform duration-200 hover:scale-105"
      >
        <MessageCircle className="w-5 h-5 text-[#B99A62]" strokeWidth={1.7} />
      </a>
    </div>
  );
};
