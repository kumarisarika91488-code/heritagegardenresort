import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, MessageCircle, Phone, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { Language, SITE_COPY } from '../data/navigation';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  presetTopic?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  language,
  presetTopic,
}) => {
  const { contactLinks } = useSiteData();
  const copy = SITE_COPY[language].bookingModal;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState(presetTopic || 'room-stay');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setError('');
      setSubmitted(false);
      if (presetTopic) {
        setEnquiryType(presetTopic);
      }
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose, presetTopic]);

  if (!isOpen) return null;

  const selectedTopicLabel =
    copy.enquiryOptions.find((o) => o.value === enquiryType)?.label ??
    enquiryType;

  const buildWhatsappUrl = () => {
    const lines = [
      'Hello Heritage Garden Resort,',
      `Name: ${name || 'Guest'}`,
      `Phone: ${phone || 'Not specified'}`,
      `Enquiry: ${selectedTopicLabel}`,
      date ? `Preferred Date: ${date}` : '',
      guests ? `Guests: ${guests}` : '',
      notes ? `Notes: ${notes}` : '',
    ].filter(Boolean);
    return contactLinks.buildWhatsappHref(lines.join('\n'));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const digitsOnly = phone.replace(/\D/g, '');
    if (!name.trim() || !phone.trim()) {
      setError(copy.errorRequired);
      return;
    }
    if (digitsOnly.length < 10) {
      setError(copy.errorPhone);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0D271B]/55 backdrop-blur-[2px] animate-backdrop-fade"
      />

      <div className="relative z-10 w-full max-w-[560px] max-h-[92dvh] overflow-y-auto bg-[#FDFCF8] border border-[#B99A62]/35 border-t-[2px] border-t-[#B99A62] shadow-[0_32px_72px_-20px_rgba(18,61,41,0.28)] rounded-[2px] animate-modal-reveal">
        <div className="flex items-start justify-between gap-4 px-7 pt-7 pb-5 border-b border-[#123D29]/10">
          <div>
            <p className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#7D6234] mb-1.5">
              {copy.kicker}
            </p>
            <h2
              id="booking-modal-title"
              className="font-display text-[28px] leading-[1.18] font-normal text-[#123D29]"
            >
              {submitted ? copy.successTitle : copy.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking enquiry"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 -mt-1 text-[#123D29] hover:bg-[#123D29]/[0.06] rounded-[2px] cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {submitted ? (
          <div className="p-7 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 shrink-0 rounded-full bg-[#123D29] text-[#B99A62] flex items-center justify-center">
                <Check className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <p className="text-[14px] leading-[1.7] text-[#3F5248]">
                {copy.successBody}
              </p>
            </div>

            <div className="bg-[#F8F7F1] border border-[#123D29]/10 p-4 text-[13px] text-[#2D4438] space-y-1.5 tabular-nums">
              <div className="flex justify-between gap-4">
                <span className="text-[#4A5B52]">{copy.nameLabel}</span>
                <span className="font-medium text-right">{name}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#4A5B52]">{copy.enquiryTypeLabel}</span>
                <span className="font-medium text-right">{selectedTopicLabel}</span>
              </div>
              {date && (
                <div className="flex justify-between gap-4">
                  <span className="text-[#4A5B52]">{copy.dateLabel}</span>
                  <span className="font-medium text-right">{date}</span>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <span className="text-[#4A5B52]">{copy.guestsLabel}</span>
                <span className="font-medium text-right">{guests}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#123D29] hover:bg-[#183F2C] text-[#FFFFFF] border border-[#B99A62]/70 rounded-[2px] px-5 py-2.5 text-[12px] font-medium tracking-[0.12em] uppercase transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B99A62]" strokeWidth={1.6} />
                <span>{copy.continueWhatsapp}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] inline-flex items-center justify-center border border-[#123D29]/20 hover:border-[#B99A62] text-[#123D29] rounded-[2px] px-6 py-2.5 text-[12px] font-medium tracking-[0.12em] uppercase cursor-pointer transition-colors"
              >
                {copy.closeLabel}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-7 space-y-5" noValidate>
            <p className="text-[13.5px] leading-[1.65] text-[#4A5B52]">
              {copy.subtitle}
            </p>

            {error && (
              <div
                role="alert"
                className="px-4 py-3 text-[12.5px] text-[#7A2020] bg-[#FDF2F2] border border-[#7A2020]/20 rounded-[2px]"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#2D4438] mb-1.5"
                >
                  {copy.nameLabel} *
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.namePlaceholder}
                  className="w-full h-[42px] px-3.5 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/20 rounded-[2px] text-[#123D29] placeholder:text-[#7D8C84] focus:outline-none focus:border-[#B99A62] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#2D4438] mb-1.5"
                >
                  {copy.phoneLabel} *
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={copy.phonePlaceholder}
                  className="w-full h-[42px] px-3.5 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/20 rounded-[2px] text-[#123D29] placeholder:text-[#7D8C84] tabular-nums focus:outline-none focus:border-[#B99A62] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-type"
                className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#2D4438] mb-1.5"
              >
                {copy.enquiryTypeLabel}
              </label>
              <select
                id="enquiry-type"
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value)}
                className="w-full h-[42px] px-3.5 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/20 rounded-[2px] text-[#123D29] focus:outline-none focus:border-[#B99A62] transition-colors"
              >
                {copy.enquiryOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="enquiry-date"
                  className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#2D4438] mb-1.5"
                >
                  {copy.dateLabel}
                </label>
                <input
                  id="enquiry-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-[42px] px-3.5 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/20 rounded-[2px] text-[#123D29] tabular-nums focus:outline-none focus:border-[#B99A62] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-guests"
                  className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#2D4438] mb-1.5"
                >
                  {copy.guestsLabel}
                </label>
                <input
                  id="enquiry-guests"
                  type="number"
                  min={1}
                  max={2000}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full h-[42px] px-3.5 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/20 rounded-[2px] text-[#123D29] tabular-nums focus:outline-none focus:border-[#B99A62] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-notes"
                className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#2D4438] mb-1.5"
              >
                {copy.notesLabel}
              </label>
              <textarea
                id="enquiry-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={copy.notesPlaceholder}
                className="w-full p-3.5 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/20 rounded-[2px] text-[#123D29] placeholder:text-[#7D8C84] focus:outline-none focus:border-[#B99A62] transition-colors resize-none"
              />
            </div>

            <div className="pt-1 space-y-3">
              <button
                type="submit"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#123D29] hover:bg-[#183F2C] text-[#FFFFFF] border border-[#B99A62]/70 rounded-[2px] px-6 py-3 text-[12px] font-medium tracking-[0.15em] uppercase cursor-pointer transition-colors duration-200 group"
              >
                <span>{copy.submitLabel}</span>
                <ArrowRight
                  className="w-4 h-4 text-[#B99A62] transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.7}
                />
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[12px] text-[#4A5B52]">
                <a
                  href={contactLinks.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#123D29] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#7D6234]" strokeWidth={1.6} />
                  <span>{copy.whatsappDirectLabel}</span>
                </a>
                <a
                  href={contactLinks.phoneHref}
                  className="inline-flex items-center gap-1.5 tabular-nums hover:text-[#123D29] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#7D6234]" strokeWidth={1.6} />
                  <span>{contactLinks.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
