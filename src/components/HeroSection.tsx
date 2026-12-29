import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMediaUrl, useSiteData } from '../context/SiteDataContext';
import { HERO_SLIDES } from '../data/homepage';

interface HeroSectionProps {
  onExplore: () => void;
  onBookStay: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExplore,
  onBookStay,
}) => {
  const { siteData } = useSiteData();
  const { hero, sections } = siteData;
  const heroBgImageUrl = useMediaUrl(hero.backgroundImage);
  const heroSlide2Url = useMediaUrl(sections.heroSlide2);
  const heroSlide3Url = useMediaUrl(sections.heroSlide3);
  const heroBgVideoUrl = useMediaUrl(hero.backgroundVideo);

  const slides = [
    {
      id: 'primary',
      image: heroBgImageUrl || HERO_SLIDES[0].image,
      alt: HERO_SLIDES[0].alt,
      caption: HERO_SLIDES[0].caption,
    },
    {
      id: 'slide-2',
      image: heroSlide2Url || HERO_SLIDES[1].image,
      alt: HERO_SLIDES[1].alt,
      caption: HERO_SLIDES[1].caption,
    },
    {
      id: 'slide-3',
      image: heroSlide3Url || HERO_SLIDES[2].image,
      alt: HERO_SLIDES[2].alt,
      caption: HERO_SLIDES[2].caption,
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isPaused || heroBgVideoUrl) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, heroBgVideoUrl, slides.length]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      aria-label="Welcome to Heritage Garden Resort"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[82vh] lg:min-h-[85vh] flex items-center overflow-hidden bg-[#0E2B1D]"
    >
      {/* Background Video (when uploaded in Admin) or Cinematic Slider */}
      {heroBgVideoUrl ? (
        <div className="absolute inset-0 z-0">
          <video
            key={heroBgVideoUrl}
            src={heroBgVideoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover object-center"
          />
        </div>
      ) : (
        slides.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                loading={index === 0 ? 'eager' : 'lazy'}
                className={`w-full h-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
                  isActive ? 'scale-[1.04]' : 'scale-100'
                }`}
              />
            </div>
          );
        })
      )}

      {/* Measured Contrast Scrim for WCAG AA Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#0A2217]/82 via-[#0A2217]/52 to-[#0A2217]/28"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#0A2217]/65 via-transparent to-[#0A2217]/25"
      />

      {/* Editorial Hero Content */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14 pt-16 pb-28 sm:pt-20 sm:pb-32 lg:pb-36">
        <div className="max-w-[700px]">
          <div className="flex items-center gap-3 mb-6">
            <span
              className="block h-px w-9 bg-[#B99A62]"
              aria-hidden="true"
            />
            <p className="text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#E6D5B3]">
              {hero.smallLabel}
            </p>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.06] font-normal text-[#FFFFFF] text-balance tracking-[-0.01em]">
            {hero.headingLine1}
            {hero.headingLine2 && (
              <>
                <br />
                <span className="italic font-normal text-[#F2E9D5]">
                  {hero.headingLine2}
                </span>
              </>
            )}
          </h1>

          <p className="mt-6 max-w-[540px] text-[15px] sm:text-[16px] leading-[1.75] text-[#EFECE2]/92 font-normal">
            {hero.supportingText}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="group min-h-[48px] inline-flex items-center gap-2.5 bg-[#FFFFFF] hover:bg-[#F8F7F1] text-[#123D29] rounded-[2px] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-all duration-200 active:scale-[0.985]"
            >
              <span>Explore the Resort</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onBookStay}
              className="group min-h-[48px] inline-flex items-center gap-2.5 bg-[#123D29]/80 hover:bg-[#123D29] backdrop-blur-sm text-[#FFFFFF] border border-[#B99A62]/80 hover:border-[#B99A62] rounded-[2px] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-all duration-200 active:scale-[0.985]"
            >
              <span>Book Your Stay</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Controls Strip: Slide controls + Scroll Cue */}
      <div className="absolute inset-x-0 bottom-10 sm:bottom-12 z-20 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14 flex items-end justify-between gap-4">
        {heroBgVideoUrl ? (
          <div className="text-[11px] tracking-[0.16em] uppercase text-[#EAE5D8]/85">
            Featured Film
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="w-9 h-9 inline-flex items-center justify-center rounded-[2px] border border-[#FFFFFF]/30 hover:border-[#B99A62] text-[#FFFFFF] hover:bg-[#123D29]/60 cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="w-9 h-9 inline-flex items-center justify-center rounded-[2px] border border-[#FFFFFF]/30 hover:border-[#B99A62] text-[#FFFFFF] hover:bg-[#123D29]/60 cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 text-[11px] tracking-[0.16em] text-[#EAE5D8] tabular-nums">
              <span>{String(activeSlide + 1).padStart(2, '0')}</span>
              <span className="h-px w-8 bg-[#B99A62]/70" aria-hidden="true" />
              <span>{String(slides.length).padStart(2, '0')}</span>
              <span className="ml-2 text-[#EAE5D8]/75 tracking-[0.06em] normal-case text-[11.5px]">
                {slides[activeSlide].caption}
              </span>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onExplore}
          aria-label="Scroll down to explore resort"
          className="hidden md:inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-[#EAE5D8]/90 hover:text-[#FFFFFF] cursor-pointer transition-colors group"
        >
          <span>Scroll</span>
          <ArrowDown
            className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-300 group-hover:translate-y-1"
            strokeWidth={1.6}
          />
        </button>

        <span className="hidden lg:inline text-[10.5px] tracking-[0.06em] text-[#EAE5D8]/65">
          Representative imagery
        </span>
      </div>
    </section>
  );
};
