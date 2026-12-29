import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useMediaUrl, useSiteData } from '../context/SiteDataContext';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  onDiscoverStory: () => void;
}

const HIGHLIGHTS = [
  { number: '01', label: 'Memorable Stays' },
  { number: '02', label: 'Beautiful Celebrations' },
  { number: '03', label: 'Exceptional Hospitality' },
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  onDiscoverStory,
}) => {
  const { siteData } = useSiteData();
  const { about } = siteData;
  const aboutPhotoUrl = useMediaUrl(about.photo);

  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 bg-[#F8F7F1]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* LEFT: Editorial Resort Photograph */}
          <Reveal className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] lg:min-h-[540px] overflow-hidden bg-[#E8E4D8] rounded-[2px] group">
              {aboutPhotoUrl && (
                <img
                  src={aboutPhotoUrl}
                  alt={about.heading}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              )}
              <span className="sr-only">Representative resort imagery</span>
            </div>
          </Reveal>

          {/* RIGHT: Editorial Story */}
          <Reveal
            delayMs={100}
            className="lg:col-span-6 flex flex-col justify-center lg:pl-4"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="block h-px w-8 bg-[#B99A62]" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
                About Our Resort
              </p>
            </div>

            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
              {about.heading}
            </h2>

            <p className="mt-6 text-[15.5px] leading-[1.8] text-[#4A5B52] max-w-[54ch] whitespace-pre-line">
              {about.paragraph}
            </p>

            <div className="mt-9">
              <button
                type="button"
                onClick={onDiscoverStory}
                className="group inline-flex items-center gap-2.5 text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#123D29] hover:text-[#7D6234] cursor-pointer transition-colors duration-200"
              >
                <span className="border-b border-[#B99A62] pb-1">
                  Discover Our Story
                </span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="mt-12 pt-8 border-t border-[#123D29]/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {HIGHLIGHTS.map((item) => (
                <div key={item.number}>
                  <span className="block text-[11px] font-medium tabular-nums tracking-[0.12em] text-[#7D6234] mb-2">
                    {item.number}
                  </span>
                  <p className="font-display text-[19px] leading-[1.3] text-[#123D29]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
