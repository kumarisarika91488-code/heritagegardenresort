import React, { useState } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export const BookingEnquiryBar: React.FC = () => {
  const { contactLinks, siteData } = useSiteData();
  const todayStr = new Date().toISOString().split('T')[0];
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [enquiryType, setEnquiryType] = useState(
    siteData.rooms[0]?.name || 'Deluxe Room'
  );
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!checkIn || !checkOut) {
      setError('Please select both check-in and check-out dates.');
      return;
    }
    if (checkOut < checkIn) {
      setError('Check-out date must be on or after check-in date.');
      return;
    }
    if (!guests || Number(guests) < 1) {
      setError('Please enter at least 1 guest.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappUrl = contactLinks.buildWhatsappHref(
    [
      'Hello Heritage Garden Resort,',
      'I would like to check availability:',
      `Type: ${enquiryType}`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Guests: ${guests}`,
    ].join('\n')
  );

  return (
    <section
      aria-label="Booking enquiry"
      className="relative z-30 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14 -mt-10 sm:-mt-14 lg:-mt-16"
    >
      <div className="bg-[#FDFCF8] border border-[#B99A62]/35 border-t-[2px] border-t-[#B99A62] shadow-[0_24px_60px_-22px_rgba(18,61,41,0.22)] rounded-[2px] p-5 sm:p-7 lg:p-8">
        {submitted ? (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 shrink-0 rounded-full bg-[#123D29] text-[#B99A62] flex items-center justify-center">
                <Check className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div>
                <h2 className="font-display text-[22px] leading-[1.2] text-[#123D29]">
                  Enquiry Ready for Confirmation
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4A5B52]">
                  Our reservations desk verifies live availability personally for{' '}
                  <span className="font-medium text-[#123D29]">{enquiryType}</span>{' '}
                  ({checkIn} to {checkOut},{' '}
                  <span className="tabular-nums">{guests}</span> guest
                  {Number(guests) > 1 ? 's' : ''}). Send directly via WhatsApp for the fastest response.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] border border-[#B99A62]/75 rounded-[2px] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B99A62]" strokeWidth={1.6} />
                <span>Send via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="min-h-[46px] inline-flex items-center justify-center border border-[#123D29]/20 hover:border-[#B99A62] text-[#123D29] rounded-[2px] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.14em] cursor-pointer transition-colors"
              >
                Edit Dates
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.75fr_1.2fr_auto] gap-4 lg:gap-5 items-end">
              <div>
                <label
                  htmlFor="bar-checkin"
                  className="block text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#7D6234] mb-2"
                >
                  Check-in Date
                </label>
                <input
                  id="bar-checkin"
                  type="date"
                  min={todayStr}
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    if (checkOut && e.target.value > checkOut) {
                      setCheckOut(e.target.value);
                    }
                  }}
                  className="w-full h-[46px] px-3.5 text-[13.5px] text-[#123D29] bg-[#F8F7F1]/70 border border-[#123D29]/16 rounded-[2px] tabular-nums focus:outline-none focus:border-[#B99A62] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="bar-checkout"
                  className="block text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#7D6234] mb-2"
                >
                  Check-out Date
                </label>
                <input
                  id="bar-checkout"
                  type="date"
                  min={checkIn || todayStr}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full h-[46px] px-3.5 text-[13.5px] text-[#123D29] bg-[#F8F7F1]/70 border border-[#123D29]/16 rounded-[2px] tabular-nums focus:outline-none focus:border-[#B99A62] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="bar-guests"
                  className="block text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#7D6234] mb-2"
                >
                  Guests
                </label>
                <input
                  id="bar-guests"
                  type="number"
                  min={1}
                  max={1000}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full h-[46px] px-3.5 text-[13.5px] text-[#123D29] bg-[#F8F7F1]/70 border border-[#123D29]/16 rounded-[2px] tabular-nums focus:outline-none focus:border-[#B99A62] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="bar-type"
                  className="block text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#7D6234] mb-2"
                >
                  Accommodation / Event Type
                </label>
                <select
                  id="bar-type"
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full h-[46px] px-3.5 text-[13.5px] text-[#123D29] bg-[#F8F7F1]/70 border border-[#123D29]/16 rounded-[2px] focus:outline-none focus:border-[#B99A62] transition-colors"
                >
                  {siteData.rooms.map((room) => (
                    <option key={room.id} value={room.name}>
                      {room.name}
                    </option>
                  ))}
                  <option value="Wedding Celebrations">Wedding Celebrations</option>
                  <option value="Wedding Lawn">Wedding Lawn</option>
                  <option value="Banquet / Conference Event">
                    Banquet / Conference Event
                  </option>
                </select>
              </div>

              <button
                type="submit"
                className="group w-full lg:w-auto h-[46px] inline-flex items-center justify-center gap-2.5 bg-[#123D29] hover:bg-[#1B5138] active:scale-[0.985] text-[#FFFFFF] border border-[#B99A62]/75 rounded-[2px] px-6 text-[11px] font-medium uppercase tracking-[0.16em] whitespace-nowrap cursor-pointer transition-all duration-200"
              >
                <span>Check Availability</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-3 text-[12.5px] text-[#7A2020] font-medium"
              >
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};
