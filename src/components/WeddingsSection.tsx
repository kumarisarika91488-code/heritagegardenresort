import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CelebrationCategoryItem,
  useMediaUrl,
  useSiteData,
} from '../context/SiteDataContext';
import { MEDIA_ASSETS } from '../data/homepage';
import { Reveal } from './Reveal';

interface WeddingsSectionProps {
  onNavigate: (path: string) => void;
}

const CelebrationTile: React.FC<{
  card: CelebrationCategoryItem;
  index: number;
  onNavigate: (path: string) => void;
}> = ({ card, index, onNavigate }) => {
  const imageUrl = useMediaUrl(card.image);

  return (
    <Reveal delayMs={index * 80}>
      <button
        type="button"
        onClick={() => onNavigate(card.path || '/celebrations')}
        className="group w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B99A62] focus-visible:outline-offset-4 rounded-[2px]"
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-[#183F2C] border border-[#B99A62]/20">
          {imageUrl && (
            <img
              src={imageUrl}
              alt={card.imageAlt || card.title}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A2016]/88 via-[#0A2016]/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <span className="block text-[10.5px] tabular-nums tracking-[0.16em] text-[#E6D5B3] mb-2">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-display text-[24px] leading-[1.2] font-normal text-[#FFFFFF]">
              {card.title}
            </h3>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#EAE5D8]/88">
              {card.description}
            </p>
          </div>
        </div>
      </button>
    </Reveal>
  );
};

export const WeddingsSection: React.FC<WeddingsSectionProps> = ({
  onNavigate,
}) => {
  const { siteData } = useSiteData();
  const { celebrations, sections } = siteData;
  const weddingsBgUrl = useMediaUrl(sections.weddingsBackground);

  return (
    <section
      id="weddings"
      className="relative py-24 sm:py-28 lg:py-36 bg-[#0F3121] text-[#F8F7F1] overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={weddingsBgUrl || MEDIA_ASSETS.weddingLawn}
          alt="Luxury outdoor wedding lawn illuminated at dusk"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0E2B1D]/92 via-[#123D29]/84 to-[#0D271B]/95"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <Reveal className="max-w-2xl mb-14 lg:mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="block h-px w-8 bg-[#B99A62]" aria-hidden="true" />
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E6D5B3]">
              Weddings &amp; Celebrations
            </p>
          </div>
          <h2 className="font-display text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.12] font-normal text-[#FFFFFF] text-balance">
            {celebrations.heading}
          </h2>
          <p className="mt-5 text-[15.5px] leading-[1.75] text-[#EAE5D8]/90 max-w-[54ch]">
            {celebrations.description}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {celebrations.items.map((card, index) => (
            <CelebrationTile
              key={card.id}
              card={card}
              index={index}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        <Reveal
          delayMs={180}
          className="mt-12 lg:mt-14 flex items-center justify-between flex-wrap gap-6 pt-8 border-t border-[#F8F7F1]/14"
        >
          <p className="text-[13px] text-[#EAE5D8]/80 max-w-md">
            Speak with our events team in Dhanbad to arrange venue tours, dates, and tailored celebration planning.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/celebrations/weddings')}
            className="group min-h-[48px] inline-flex items-center gap-2.5 bg-[#FFFFFF] hover:bg-[#F8F7F1] text-[#123D29] rounded-[2px] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-all duration-200 active:scale-[0.985]"
          >
            <span>Plan Your Celebration</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </button>
        </Reveal>
      </div>
    </section>
  );
};
