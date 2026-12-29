import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useMediaUrl, useSiteData } from '../context/SiteDataContext';
import { BANQUET_HIGHLIGHTS } from '../data/homepage';
import { Reveal } from './Reveal';

interface BanquetSectionProps {
  onExploreSpaces: () => void;
}

export const BanquetSection: React.FC<BanquetSectionProps> = ({
  onExploreSpaces,
}) => {
  const { siteData } = useSiteData();
  const { sections } = siteData;
  const banquetPhotoUrl = useMediaUrl(sections.banquetPhoto);

  return (
    <section
      id="banquet"
      className="py-20 sm:py-24 lg:py-32 bg-[#F8F7F1]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* LEFT: Editorial Content */}
          <Reveal className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-5">
              <span className="block h-px w-8 bg-[#B99A62]" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
                Banquet &amp; Conference
              </p>
            </div>

            <h2 className="font-display text-[clamp(2rem,3.4vw,2.95rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
              {sections.banquetHeading}
            </h2>

            <p className="mt-5 text-[15px] leading-[1.75] text-[#4A5B52]">
              {sections.banquetDescription}
            </p>

            <div className="mt-9 divide-y divide-[#123D29]/12 border-t border-b border-[#123D29]/12">
              {BANQUET_HIGHLIGHTS.map((item) => (
                <div key={item.id} className="py-5 flex items-start gap-5">
                  <span className="text-[11px] font-medium tabular-nums tracking-[0.12em] text-[#7D6234] mt-1 shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-display text-[20px] leading-[1.25] font-normal text-[#123D29]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#4A5B52]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onExploreSpaces}
                className="group min-h-[48px] inline-flex items-center gap-2.5 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] border border-[#B99A62]/75 rounded-[2px] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-all duration-200"
              >
                <span>Explore Event Spaces</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>

          {/* RIGHT: Banquet Pavilion Image */}
          <Reveal delayMs={100} className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative h-full min-h-[340px] lg:min-h-[560px] overflow-hidden rounded-[2px] bg-[#E8E4D8] group">
              {banquetPhotoUrl && (
                <img
                  src={banquetPhotoUrl}
                  alt={sections.banquetHeading}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
