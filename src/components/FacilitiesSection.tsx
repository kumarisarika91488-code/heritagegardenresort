import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  EditableFacility,
  useMediaUrl,
  useSiteData,
} from '../context/SiteDataContext';
import { Reveal } from './Reveal';

interface FacilitiesSectionProps {
  onNavigate: (path: string) => void;
}

const FacilityCard: React.FC<{
  facility: EditableFacility;
  index: number;
  onNavigate: (path: string) => void;
}> = ({ facility, index, onNavigate }) => {
  const imageUrl = useMediaUrl(facility.image);

  return (
    <Reveal delayMs={(index % 3) * 80} className="group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#E8E4D8]">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={facility.imageAlt || facility.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
        )}
      </div>

      <div className="pt-5 flex-1 flex flex-col">
        <h3 className="font-display text-[22px] leading-[1.25] font-normal text-[#123D29]">
          {facility.title}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.65] text-[#4A5B52] flex-1">
          {facility.description}
        </p>
        <button
          type="button"
          onClick={() => onNavigate(facility.path || '/experiences/facilities')}
          className="mt-4 w-fit inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[#123D29] hover:text-[#7D6234] cursor-pointer transition-colors"
        >
          <span className="border-b border-[#B99A62]/80 pb-0.5">
            Explore More
          </span>
          <ArrowRight
            className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </button>
      </div>
    </Reveal>
  );
};

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({
  onNavigate,
}) => {
  const { siteData } = useSiteData();

  return (
    <section
      id="facilities"
      className="py-20 sm:py-24 lg:py-32 bg-[#F8F7F1] border-t border-[#123D29]/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <Reveal className="max-w-2xl mb-14 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="block h-px w-8 bg-[#B99A62]" aria-hidden="true" />
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
              Facilities &amp; Experiences
            </p>
          </div>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
            {siteData.sections.facilitiesHeading}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {siteData.facilities.map((facility, index) => (
            <FacilityCard
              key={facility.id}
              facility={facility}
              index={index}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
