import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useMediaUrl, useSiteData } from '../context/SiteDataContext';
import { Reveal } from './Reveal';

interface DiningSectionProps {
  onExploreDining: () => void;
}

export const DiningSection: React.FC<DiningSectionProps> = ({
  onExploreDining,
}) => {
  const { siteData } = useSiteData();
  const { sections } = siteData;
  const diningPhotoUrl = useMediaUrl(sections.diningPhoto);

  return (
    <section
      id="dining"
      className="py-20 sm:py-24 lg:py-32 bg-[#FDFCF8] border-t border-[#123D29]/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* LEFT: Dining Atmosphere Photograph */}
          <Reveal className="lg:col-span-7">
            <div className="relative h-full min-h-[340px] lg:min-h-[500px] overflow-hidden rounded-[2px] bg-[#E8E4D8] group">
              {diningPhotoUrl && (
                <img
                  src={diningPhotoUrl}
                  alt={sections.diningHeading}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              )}
            </div>
          </Reveal>

          {/* RIGHT: Editorial Dining Copy */}
          <Reveal
            delayMs={100}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="block h-px w-8 bg-[#B99A62]" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
                Culinary Experience
              </p>
            </div>

            <h2 className="font-display text-[clamp(2rem,3.4vw,2.95rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
              {sections.diningHeading}
            </h2>

            <p className="mt-5 text-[15.5px] leading-[1.8] text-[#4A5B52]">
              {sections.diningDescription}
            </p>

            <div className="mt-8 pt-6 border-t border-[#123D29]/12 grid grid-cols-2 gap-6 text-[13px] text-[#4A5B52]">
              <div>
                <p className="font-display text-[17px] text-[#123D29]">
                  Warm Ambience
                </p>
                <p className="mt-1 leading-[1.6]">
                  Thoughtfully arranged seating for unhurried meals together.
                </p>
              </div>
              <div>
                <p className="font-display text-[17px] text-[#123D29]">
                  Event Dining
                </p>
                <p className="mt-1 leading-[1.6]">
                  Tailored hospitality for weddings and private gatherings.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onExploreDining}
                className="group inline-flex items-center gap-2.5 text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#123D29] hover:text-[#7D6234] cursor-pointer transition-colors duration-200"
              >
                <span className="border-b border-[#B99A62] pb-1">
                  Explore Dining
                </span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
