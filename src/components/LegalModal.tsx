import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ doc, onClose }) => {
  const { contactLinks } = useSiteData();
  useEffect(() => {
    if (!doc) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [doc, onClose]);

  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0D271B]/60 backdrop-blur-[2px] animate-backdrop-fade"
      />

      <div className="relative z-10 w-full max-w-[600px] max-h-[85dvh] overflow-y-auto bg-[#FDFCF8] border border-[#B99A62]/35 border-t-[2px] border-t-[#B99A62] rounded-[2px] p-7 sm:p-9 shadow-2xl animate-modal-reveal">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#123D29]/12">
          <h2
            id="legal-modal-title"
            className="font-display text-[26px] text-[#123D29]"
          >
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-10 h-10 inline-flex items-center justify-center text-[#123D29] hover:bg-[#123D29]/[0.06] rounded-[2px] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-[14px] leading-[1.75] text-[#4A5B52]">
          {isPrivacy ? (
            <>
              <p>
                Heritage Garden Resort respects guest privacy. Information
                submitted through enquiry forms (name, phone number, email, and
                stay preferences) is used strictly to respond to your booking or
                event enquiry.
              </p>
              <p>
                This website integrates Google Maps features to help visitors
                locate the resort. Use of Google Maps features is subject to the
                Google Maps/Google Earth Additional Terms of Service and the
                Google Privacy Policy.
              </p>
              <p>
                For privacy questions or updates, please write to{' '}
                <a
                  href={contactLinks.emailHref}
                  className="text-[#123D29] underline decoration-[#B99A62]"
                >
                  {contactLinks.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                All stay enquiries, wedding dates, banquet capacities, room
                inclusions, and pricing submitted via this website are subject
                to direct confirmation from the Heritage Garden Resort desk.
              </p>
              <p>
                Representative imagery shown on this preview website serves as a
                visual layout placeholder until replaced with verified resort
                photographs. Provisional address details are subject to final
                owner verification.
              </p>
              <p>
                Interactive maps displayed on this site are powered by Google
                Maps Platform and governed by applicable Google End User Terms.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
