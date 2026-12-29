import React, { useEffect } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Compass,
  Feather,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import { useMediaUrl, useSiteData } from '../context/SiteDataContext';
import {
  CORE_PHILOSOPHY_CARDS,
  HERITAGE_VALUES,
  PHILOSOPHY_MEDIA,
} from '../data/philosophy';
import { Reveal } from './Reveal';

interface PhilosophyPageProps {
  onNavigate: (path: string) => void;
}

const VALUE_ICONS = {
  heart: HeartHandshake,
  spark: Feather,
  calendar: Sparkles,
  users: Compass,
};

export const PhilosophyPage: React.FC<PhilosophyPageProps> = ({
  onNavigate,
}) => {
  const { siteData } = useSiteData();
  const liveHeroUrl = useMediaUrl(siteData.hero.backgroundImage);
  const liveAboutUrl = useMediaUrl(siteData.about.photo);
  const liveWeddingUrl = useMediaUrl(siteData.celebrations.items[0]?.image);
  const liveRoomUrl = useMediaUrl(siteData.rooms[0]?.image);
  const liveSlide2Url = useMediaUrl(siteData.sections.heroSlide2);

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      'The Heritage Philosophy & Vision Behind the Sanctuary — Heritage Garden Resort';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const scrollToPhilosophy = () => {
    const target = document.getElementById('our-philosophy');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F8F7F1] text-[#123D29]">
      {/* 2. HERO SECTION – THE SOUL OF HERITAGE */}
      <section
        aria-label="The Essence of Heritage"
        className="relative w-full min-h-[82vh] lg:min-h-[86vh] flex items-center overflow-hidden bg-[#0E2B1D]"
      >
        <div className="absolute inset-0 z-0">
          <img
            src={liveHeroUrl || PHILOSOPHY_MEDIA.heroGoldenHour}
            alt="Golden-hour garden sanctuary pavilion at Heritage Garden Resort"
            referrerPolicy="no-referrer"
            loading="eager"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A2217]/80 via-[#0A2217]/48 to-[#0A2217]/24"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A2217]/65 via-transparent to-[#0A2217]/20"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14 py-24 lg:py-32">
          <div className="max-w-[740px]">
            <div className="flex items-center gap-3 mb-6">
              <span
                className="block h-px w-10 bg-[#B99A62]"
                aria-hidden="true"
              />
              <p className="text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#E6D5B3]">
                The Essence of Heritage
              </p>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[1.07] font-normal text-[#FFFFFF] text-balance tracking-[-0.01em]">
              More Than a Destination.
              <br />
              <span className="italic font-normal text-[#F2E9D5]">
                A Philosophy of Living.
              </span>
            </h1>

            <div className="mt-7 h-px w-20 bg-[#B99A62]" aria-hidden="true" />

            <p className="mt-7 max-w-[560px] text-[15.5px] sm:text-[16.5px] leading-[1.78] text-[#EFECE2]/92">
              Discover the values, vision and timeless inspiration that shape
              the spirit of Heritage Garden Resort.
            </p>
          </div>
        </div>

        {/* Bottom Scroll Cue + Representative Asset Notice */}
        <div className="absolute inset-x-0 bottom-9 z-10 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={scrollToPhilosophy}
            aria-label="Scroll to our philosophy"
            className="inline-flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#EAE5D8]/90 hover:text-[#FFFFFF] cursor-pointer transition-colors group"
          >
            <span>Read Our Story</span>
            <ArrowDown
              className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-300 group-hover:translate-y-1"
              strokeWidth={1.6}
            />
          </button>

          <span className="hidden sm:inline text-[10.5px] tracking-[0.06em] text-[#EAE5D8]/65">
            Representative imagery
          </span>
        </div>
      </section>

      {/* 3. THE HERITAGE PHILOSOPHY */}
      <section
        id="our-philosophy"
        className="py-20 sm:py-24 lg:py-32 bg-[#F8F7F1]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] lg:min-h-[540px] overflow-hidden rounded-[2px] bg-[#E8E4D8] group">
                <img
                  src={PHILOSOPHY_MEDIA.architectureDetail}
                  alt="Representative architectural sandstone archway and brass welcome vessel opening to lush gardens"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal
              delayMs={100}
              className="lg:col-span-6 flex flex-col justify-center lg:pl-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="block h-px w-8 bg-[#B99A62]"
                  aria-hidden="true"
                />
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
                  Our Philosophy
                </p>
              </div>

              <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.13] font-normal text-[#123D29] text-balance">
                Rooted in Nature.
                <br />
                Defined by Hospitality.
              </h2>

              <div className="mt-6 h-px w-16 bg-[#B99A62]" aria-hidden="true" />

              <div className="mt-7 space-y-5 text-[15.5px] leading-[1.82] text-[#4A5B52] max-w-[56ch]">
                <p>
                  At Heritage Garden Resort, the essence of hospitality goes
                  beyond providing a place to stay. It is about creating
                  meaningful experiences, celebrating togetherness and offering
                  an environment where every guest feels welcomed.
                </p>
                <p>
                  Inspired by the beauty of nature and the timeless spirit of
                  hospitality, our philosophy embraces comfort, thoughtful
                  experiences and memorable moments.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. THE MEANING OF OUR SANCTUARY */}
      <section className="py-20 sm:py-24 lg:py-32 bg-[#FDFCF8] border-t border-[#123D29]/8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
          <Reveal className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-3 mb-5">
              <span
                className="block h-px w-8 bg-[#B99A62]"
                aria-hidden="true"
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
                The Sanctuary
              </p>
              <span
                className="block h-px w-8 bg-[#B99A62]"
                aria-hidden="true"
              />
            </div>

            <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
              A Sanctuary of Serenity and Togetherness
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.82] text-[#4A5B52] max-w-[62ch] mx-auto">
              <p>
                Every beautiful destination has a story. At Heritage Garden
                Resort, the idea of a sanctuary represents a welcoming
                environment where people can come together, celebrate special
                occasions and enjoy moments of comfort.
              </p>
              <p>
                It is a place where nature, celebrations and hospitality come
                together to create lasting memories.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="relative aspect-[16/9] sm:aspect-[21/9] overflow-hidden rounded-[2px] bg-[#E8E4D8] group">
              <img
                src={PHILOSOPHY_MEDIA.sanctuaryPanorama}
                alt="Representative wide panoramic garden sanctuary pathway and lily ponds"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. OUR CORE PHILOSOPHY – 2x2 EDITORIAL GRID */}
      <section className="py-20 sm:py-24 lg:py-32 bg-[#F8F7F1] border-t border-[#123D29]/8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
          <Reveal className="max-w-2xl mb-14 lg:mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="block h-px w-8 bg-[#B99A62]"
                aria-hidden="true"
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
                Founding Principles
              </p>
            </div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
              Our Core Philosophy
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            {CORE_PHILOSOPHY_CARDS.map((card, index) => {
              const cardSrc =
                index === 0
                  ? liveAboutUrl || card.image
                  : index === 2
                    ? liveWeddingUrl || card.image
                    : index === 3
                      ? liveRoomUrl || card.image
                      : card.image;
              return (
              <Reveal
                key={card.number}
                delayMs={(index % 2) * 100}
                className="group flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-[#E8E4D8]">
                  <img
                    src={cardSrc}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="pt-6 pb-2 border-b border-[#123D29]/12 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="text-[11px] font-medium tabular-nums tracking-[0.16em] text-[#7D6234]">
                      {card.number}
                    </span>
                    <span
                      className="h-px w-6 bg-[#B99A62]/70"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-[26px] leading-[1.2] font-normal text-[#123D29]">
                    {card.title}
                  </h3>
                  <p className="mt-3 pb-4 text-[14.5px] leading-[1.75] text-[#4A5B52] max-w-[56ch]">
                    {card.description}
                  </p>
                </div>
              </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. OUR VISION – FULL-WIDTH SUNSET STATEMENT */}
      <section
        aria-label="Our Vision"
        className="relative py-28 sm:py-32 lg:py-40 bg-[#0D271B] text-[#F8F7F1] overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src={PHILOSOPHY_MEDIA.visionSunset}
            alt="Representative serene sunset reflection over luxury Indian garden resort"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0C261A]/78 via-[#123D29]/68 to-[#0B2217]/86"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
          <Reveal className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <span
                className="block h-px w-9 bg-[#B99A62]"
                aria-hidden="true"
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#E6D5B3]">
                Our Vision
              </p>
              <span
                className="block h-px w-9 bg-[#B99A62]"
                aria-hidden="true"
              />
            </div>

            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.6rem)] leading-[1.12] font-normal text-[#FFFFFF] text-balance">
              To Create Experiences That Last Beyond Every Visit.
            </h2>

            <div className="mt-8 space-y-5 text-[15.5px] sm:text-[16.5px] leading-[1.82] text-[#EFECE2]/92 max-w-[60ch] mx-auto">
              <p>
                Our vision is to establish Heritage Garden Resort as a
                distinguished destination for hospitality, memorable
                celebrations and meaningful experiences.
              </p>
              <p>
                We aspire to create an environment where every guest experiences
                warmth, comfort and the beauty of togetherness.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. OUR COMMITMENT */}
      <section className="py-20 sm:py-24 lg:py-32 bg-[#FDFCF8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] lg:min-h-[520px] overflow-hidden rounded-[2px] bg-[#E8E4D8] group">
                <img
                  src={liveHeroUrl || PHILOSOPHY_MEDIA.heroEstate}
                  alt="Resort architecture framed by manicured lawns and evening lanterns"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal
              delayMs={100}
              className="lg:col-span-6 flex flex-col justify-center lg:pl-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="block h-px w-8 bg-[#B99A62]"
                  aria-hidden="true"
                />
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
                  Our Commitment
                </p>
              </div>

              <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
                Every Detail Matters.
              </h2>

              <div className="mt-6 h-px w-16 bg-[#B99A62]" aria-hidden="true" />

              <div className="mt-7 space-y-5 text-[15.5px] leading-[1.82] text-[#4A5B52] max-w-[54ch]">
                <p>
                  Our commitment is reflected in the way we welcome our guests,
                  care for their experiences and create spaces for memorable
                  moments.
                </p>
                <p>
                  We believe that genuine hospitality is found in thoughtful
                  service, welcoming surroundings and a dedication to making
                  every visit special.
                </p>
              </div>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="group min-h-[48px] inline-flex items-center gap-2.5 bg-[#123D29] hover:bg-[#1B5138] active:scale-[0.985] text-[#FFFFFF] border border-[#B99A62]/75 rounded-[2px] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-all duration-200"
                >
                  <span>Discover the Resort</span>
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

      {/* 8. THE HERITAGE PROMISE – FOUR VALUES */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#F8F7F1] border-t border-[#123D29]/8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
          <Reveal className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <span
                className="block h-px w-8 bg-[#B99A62]"
                aria-hidden="true"
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
                The Heritage Promise
              </p>
              <span
                className="block h-px w-8 bg-[#B99A62]"
                aria-hidden="true"
              />
            </div>

            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.15] font-normal text-[#123D29] text-balance">
              The Values Behind Every Experience
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#123D29]/12 divide-y sm:divide-y-0 sm:divide-x divide-[#123D29]/12">
            {HERITAGE_VALUES.map((value, index) => {
              const Icon = VALUE_ICONS[value.icon];
              return (
                <Reveal
                  key={value.id}
                  delayMs={index * 70}
                  className="py-10 px-6 lg:px-8 flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-full border border-[#B99A62]/55 flex items-center justify-center text-[#123D29] mb-5">
                    <Icon className="w-5 h-5 text-[#7D6234]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-[21px] leading-[1.3] font-normal text-[#123D29]">
                    {value.title}
                  </h3>
                  <span
                    className="mt-4 block h-px w-8 bg-[#B99A62]"
                    aria-hidden="true"
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CLOSING BRAND STATEMENT */}
      <section
        aria-label="Closing brand statement"
        className="relative py-28 sm:py-32 lg:py-36 bg-[#0F2F20] text-[#FFFFFF] overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src={liveSlide2Url || liveAboutUrl || PHILOSOPHY_MEDIA.gardenCourtyard}
            alt="Serene garden courtyard illuminated in warm afternoon light"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0E2B1D]/88 via-[#123D29]/82 to-[#0E2F20]/94"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
          <Reveal className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.55rem)] leading-[1.12] font-normal text-[#FFFFFF] text-balance">
              Where Every Moment Becomes a Beautiful Memory.
            </h2>

            <p className="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#EFECE2]/90 max-w-[58ch] mx-auto">
              Experience the spirit of Heritage Garden Resort — where
              hospitality meets nature and every gathering becomes meaningful.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="group min-h-[48px] inline-flex items-center gap-2.5 bg-[#FFFFFF] hover:bg-[#F8F7F1] text-[#123D29] rounded-[2px] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-all duration-200 active:scale-[0.985]"
              >
                <span>Explore Our Resort</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="min-h-[48px] inline-flex items-center gap-2 bg-transparent hover:bg-[#183F2C] text-[#FFFFFF] border border-[#B99A62]/80 hover:border-[#B99A62] rounded-[2px] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-colors duration-200"
              >
                <span>Plan Your Visit</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
