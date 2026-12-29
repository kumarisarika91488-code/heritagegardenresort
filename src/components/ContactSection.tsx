import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { ResortMap } from './ResortMap';
import { Reveal } from './Reveal';

export const ContactSection: React.FC = () => {
  const { siteData, contactLinks } = useSiteData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please complete your name, phone number, and message.');
      return;
    }
    if (digits.length < 10) {
      setError('Please provide a valid phone number (at least 10 digits).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappMessageUrl = contactLinks.buildWhatsappHref(
    [
      'Hello Heritage Garden Resort,',
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : '',
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 lg:py-32 bg-[#FDFCF8] border-t border-[#123D29]/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <Reveal className="max-w-2xl mb-14 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="block h-px w-8 bg-[#B99A62]" aria-hidden="true" />
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
              Contact &amp; Directions
            </p>
          </div>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
            Plan Your Visit
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT: Contact Details + Google Map */}
          <Reveal className="lg:col-span-6 space-y-8">
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-[22px] text-[#123D29]">
                  {siteData.contact.name}
                </h3>
                <p className="mt-1 text-[11px] tracking-[0.06em] text-[#7D6234]">
                  Editable anytime from the Admin Panel.
                </p>
              </div>

              <div className="divide-y divide-[#123D29]/10 border-t border-b border-[#123D29]/10 text-[14px]">
                <div className="py-4 flex items-start gap-4">
                  <MapPin
                    className="w-4 h-4 text-[#B99A62] mt-1 shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div className="text-[#2D4438] leading-[1.65]">
                    <p>{contactLinks.addressLine1}</p>
                    {contactLinks.addressLine2 && (
                      <p>{contactLinks.addressLine2}</p>
                    )}
                  </div>
                </div>

                <div className="py-4 flex items-center justify-between gap-4 flex-wrap">
                  <a
                    href={contactLinks.phoneHref}
                    className="inline-flex items-center gap-4 text-[#123D29] hover:text-[#7D6234] transition-colors tabular-nums"
                  >
                    <Phone
                      className="w-4 h-4 text-[#B99A62] shrink-0"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{contactLinks.phoneDisplay}</span>
                  </a>
                  <a
                    href={contactLinks.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#123D29] hover:text-[#7D6234] border-b border-[#B99A62]/70 pb-0.5 transition-colors"
                  >
                    <MessageCircle
                      className="w-3.5 h-3.5 text-[#7D6234]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="py-4 flex items-center gap-4">
                  <Mail
                    className="w-4 h-4 text-[#B99A62] shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <a
                    href={contactLinks.emailHref}
                    className="text-[#123D29] hover:text-[#7D6234] transition-colors"
                  >
                    {contactLinks.email}
                  </a>
                </div>

                <div className="py-4 flex items-center gap-4">
                  <Globe
                    className="w-4 h-4 text-[#B99A62] shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <a
                    href={contactLinks.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#123D29] hover:text-[#7D6234] transition-colors"
                  >
                    {contactLinks.websiteDisplay}
                  </a>
                </div>
              </div>
            </div>

            <ResortMap />
          </Reveal>

          {/* RIGHT: Contact Enquiry Form */}
          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="bg-[#F8F7F1] border border-[#B99A62]/30 border-t-[2px] border-t-[#B99A62] rounded-[2px] p-7 sm:p-10">
              <h3 className="font-display text-[28px] leading-[1.2] font-normal text-[#123D29]">
                Send an Enquiry
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4A5B52]">
                Have questions about stays, weddings, banquet venues, or dining?
                Our hospitality team will be pleased to assist you.
              </p>

              {submitted ? (
                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-full bg-[#123D29] text-[#B99A62] flex items-center justify-center">
                      <Check className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="font-display text-[21px] text-[#123D29]">
                        Message Prepared
                      </p>
                      <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#4A5B52]">
                        Thank you, {name}. You can send this message directly to
                        our team via WhatsApp for immediate confirmation.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={whatsappMessageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[46px] inline-flex items-center gap-2 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] border border-[#B99A62]/75 rounded-[2px] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors"
                    >
                      <MessageCircle
                        className="w-4 h-4 text-[#B99A62]"
                        strokeWidth={1.6}
                      />
                      <span>Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="min-h-[46px] inline-flex items-center border border-[#123D29]/22 hover:border-[#B99A62] text-[#123D29] rounded-[2px] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.14em] cursor-pointer transition-colors"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-5"
                  noValidate
                >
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
                        htmlFor="contact-name"
                        className="block text-[10.5px] font-medium uppercase tracking-[0.15em] text-[#2D4438] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full h-[46px] px-3.5 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/18 rounded-[2px] text-[#123D29] placeholder:text-[#7D8C84] focus:outline-none focus:border-[#B99A62] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[10.5px] font-medium uppercase tracking-[0.15em] text-[#2D4438] mb-2"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98317 99925"
                        className="w-full h-[46px] px-3.5 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/18 rounded-[2px] text-[#123D29] placeholder:text-[#7D8C84] tabular-nums focus:outline-none focus:border-[#B99A62] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10.5px] font-medium uppercase tracking-[0.15em] text-[#2D4438] mb-2"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-[46px] px-3.5 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/18 rounded-[2px] text-[#123D29] placeholder:text-[#7D8C84] focus:outline-none focus:border-[#B99A62] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[10.5px] font-medium uppercase tracking-[0.15em] text-[#2D4438] mb-2"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your stay dates, wedding plans, or enquiry..."
                      className="w-full p-3.5 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/18 rounded-[2px] text-[#123D29] placeholder:text-[#7D8C84] focus:outline-none focus:border-[#B99A62] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#123D29] hover:bg-[#1B5138] active:scale-[0.985] text-[#FFFFFF] border border-[#B99A62]/75 rounded-[2px] px-6 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-all duration-200"
                  >
                    <span>Submit Enquiry</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
