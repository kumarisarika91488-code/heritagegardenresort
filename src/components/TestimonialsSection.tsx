import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Star } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { VERIFIED_GUEST_REVIEWS } from '../data/homepage';
import { Reveal } from './Reveal';

export const TestimonialsSection: React.FC = () => {
  const { contactLinks } = useSiteData();
  const [activeIndex, setActiveIndex] = useState(0);
  const reviews = VERIFIED_GUEST_REVIEWS;

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 lg:py-32 bg-[#F8F7F1] border-t border-[#123D29]/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <Reveal className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="block h-px w-8 bg-[#B99A62]" aria-hidden="true" />
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
              Guest Reflections
            </p>
            <span className="block h-px w-8 bg-[#B99A62]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
            Words From Our Guests
          </h2>

          {reviews.length > 0 ? (
            <div className="mt-12 bg-[#FDFCF8] border border-[#B99A62]/30 rounded-[2px] p-8 sm:p-12">
              <div className="flex items-center justify-center gap-1 mb-6">
                {Array.from({ length: reviews[activeIndex].rating }).map(
                  (_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#B99A62] text-[#B99A62]"
                      aria-hidden="true"
                    />
                  )
                )}
              </div>

              <blockquote className="font-display italic text-[22px] sm:text-[26px] leading-[1.45] text-[#123D29]">
                &ldquo;{reviews[activeIndex].feedback}&rdquo;
              </blockquote>

              <div className="mt-7 text-[12px] tracking-[0.12em] uppercase text-[#4A5B52]">
                <span className="font-semibold text-[#123D29]">
                  {reviews[activeIndex].author}
                </span>
                {reviews[activeIndex].source && (
                  <>
                    <span className="mx-2 text-[#B99A62]" aria-hidden="true">
                      ·
                    </span>
                    <span>{reviews[activeIndex].source}</span>
                  </>
                )}
              </div>

              {reviews.length > 1 && (
                <div className="mt-8 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + reviews.length) % reviews.length
                      )
                    }
                    aria-label="Previous review"
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#123D29]/20 hover:border-[#B99A62] text-[#123D29] rounded-[2px] cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
                  </button>
                  <span className="text-[11px] tabular-nums tracking-[0.14em] text-[#4A5B52]">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(reviews.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % reviews.length)
                    }
                    aria-label="Next review"
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#123D29]/20 hover:border-[#B99A62] text-[#123D29] rounded-[2px] cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-10 bg-[#FDFCF8] border border-[#B99A62]/30 rounded-[2px] p-9 sm:p-14">
              <p className="font-display italic text-[22px] sm:text-[26px] leading-[1.45] text-[#123D29]">
                Verified guest reviews will be published here as guests share
                their genuine stays and celebrations with us.
              </p>
              <p className="mt-4 text-[14px] leading-[1.7] text-[#4A5B52] max-w-xl mx-auto">
                We feature only authentic feedback from real visitors — never
                fabricated ratings or testimonials.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={contactLinks.buildWhatsappHref(
                    'Hello Heritage Garden Resort, I would like to share feedback about my visit.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center gap-2 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] border border-[#B99A62]/75 rounded-[2px] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#B99A62]" strokeWidth={1.6} />
                  <span>Share Your Experience</span>
                </a>
                <a
                  href={contactLinks.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center gap-2 border border-[#123D29]/20 hover:border-[#B99A62] text-[#123D29] rounded-[2px] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors"
                >
                  <span>Find Us on Google</span>
                </a>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
};
