import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from 'lucide-react';
import { useMediaUrl, useSiteData } from '../context/SiteDataContext';
import {
  GALLERY_CATEGORIES,
  GalleryCategory,
  GalleryItem,
} from '../data/homepage';
import { Reveal } from './Reveal';
import {
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  isYouTubeUrl,
} from '../utils/videoUrl';

interface GallerySectionProps {
  onViewCompleteGallery: () => void;
}

const GalleryTile: React.FC<{
  item: GalleryItem;
  isWide: boolean;
  onClick: () => void;
}> = ({ item, isWide, onClick }) => {
  const imageUrl = useMediaUrl(item.image);
  const videoUrl = useMediaUrl(item.videoUrl);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open ${item.title}`}
      className={`group relative overflow-hidden rounded-[2px] bg-[#E8E4D8] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B99A62] focus-visible:outline-offset-2 ${
        isWide ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
      }`}
    >
      {item.type === 'video' ? (
        imageUrl ? (
          <img
            src={imageUrl}
            alt={item.imageAlt || item.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : getYouTubeThumbnailUrl(videoUrl) ? (
          <img
            src={getYouTubeThumbnailUrl(videoUrl) || ''}
            alt={item.imageAlt || item.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : videoUrl && !isYouTubeUrl(videoUrl) ? (
          <video
            src={videoUrl}
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : null
      ) : (
        imageUrl && (
          <img
            src={imageUrl}
            alt={item.imageAlt || item.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        )
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0A2217]/82 via-[#0A2217]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
      />

      {item.type === 'video' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="w-16 h-16 rounded-full bg-[#123D29]/85 border border-[#B99A62] text-[#FFFFFF] inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <Play className="w-6 h-6 ml-0.5 text-[#B99A62]" strokeWidth={1.6} />
          </span>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#E6D5B3]">
          {item.category}
        </p>
        <p className="mt-1 font-display text-[20px] leading-[1.2] text-[#FFFFFF]">
          {item.title}
        </p>
      </div>
    </button>
  );
};

const LightboxMedia: React.FC<{ item: GalleryItem }> = ({ item }) => {
  const imageUrl = useMediaUrl(item.image);
  const videoUrl = useMediaUrl(item.videoUrl);

  if (item.type === 'video') {
    if (videoUrl) {
      const ytEmbed = getYouTubeEmbedUrl(videoUrl, true);
      if (ytEmbed) {
        return (
          <div className="w-full max-w-4xl aspect-video rounded-[2px] overflow-hidden shadow-2xl bg-black">
            <iframe
              src={ytEmbed}
              title={item.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        );
      }

      return (
        <video
          key={videoUrl}
          src={videoUrl}
          poster={imageUrl || undefined}
          controls
          autoPlay
          playsInline
          className="max-h-[72vh] w-full max-w-4xl rounded-[2px] shadow-2xl bg-black"
        />
      );
    }

    return (
      <div className="w-full max-w-3xl aspect-video bg-[#123D29] border border-[#B99A62]/40 rounded-[2px] flex flex-col items-center justify-center p-8 text-center">
        <div className="w-16 h-16 rounded-full border border-[#B99A62] text-[#B99A62] inline-flex items-center justify-center mb-5">
          <Play className="w-7 h-7 ml-0.5" strokeWidth={1.5} />
        </div>
        <h3 className="font-display text-[26px] text-[#FFFFFF]">
          {item.title}
        </h3>
        <p className="mt-3 text-[14px] leading-[1.65] text-[#EAE5D8]/85 max-w-md">
          Upload a resort video in the Admin Panel under Gallery to play it right here.
        </p>
      </div>
    );
  }

  return imageUrl ? (
    <img
      src={imageUrl}
      alt={item.imageAlt || item.title}
      referrerPolicy="no-referrer"
      className="max-h-[72vh] w-auto max-w-full object-contain rounded-[2px] shadow-2xl"
    />
  ) : null;
};

const VideoShowcaseCard: React.FC<{ item: GalleryItem }> = ({ item }) => {
  const videoUrl = useMediaUrl(item.videoUrl);
  const posterUrl = useMediaUrl(item.image);
  const [isPlaying, setIsPlaying] = useState(false);

  if (!videoUrl) return null;

  const ytEmbed = getYouTubeEmbedUrl(videoUrl, true);
  const effectivePoster =
    posterUrl || getYouTubeThumbnailUrl(videoUrl) || undefined;

  return (
    <article className="bg-[#FDFCF8] border border-[#123D29]/12 rounded-[2px] overflow-hidden shadow-[0_12px_32px_-20px_rgba(18,61,41,0.28)]">
      <div className="relative aspect-video bg-[#0B1F15]">
        {ytEmbed ? (
          isPlaying ? (
            <iframe
              src={ytEmbed}
              title={item.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play ${item.title}`}
              className="group relative w-full h-full block cursor-pointer"
            >
              {effectivePoster && (
                <img
                  src={effectivePoster}
                  alt={item.imageAlt || item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#0A2217]/35 group-hover:bg-[#0A2217]/20 transition-colors"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-[#123D29]/90 border-2 border-[#B99A62] text-[#FFFFFF] inline-flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-6 h-6 ml-0.5 text-[#E6D5B3]" strokeWidth={1.8} />
                </span>
              </span>
            </button>
          )
        ) : (
          <video
            src={videoUrl}
            poster={effectivePoster}
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#7D6234]">
          {item.category}
        </p>
        <h4 className="mt-1.5 font-display text-[22px] leading-[1.2] text-[#123D29]">
          {item.title}
        </h4>
        {item.caption && (
          <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4A5B52]">
            {item.caption}
          </p>
        )}
      </div>
    </article>
  );
};

export const GallerySection: React.FC<GallerySectionProps> = ({
  onViewCompleteGallery,
}) => {
  const { siteData } = useSiteData();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'ALL'
      ? siteData.gallery
      : siteData.gallery.filter((item) => item.category === activeCategory);

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="py-20 sm:py-24 lg:py-32 bg-[#FDFCF8] border-t border-[#123D29]/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block h-px w-8 bg-[#B99A62]" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6234]">
                Visual Journal
              </p>
            </div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.14] font-normal text-[#123D29] text-balance">
              Moments at Heritage Garden Resort
            </h2>
          </div>

          <p className="text-[12.5px] text-[#5A6B62] max-w-sm lg:text-right">
            All photos and videos are managed directly from the Admin Panel.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Gallery categories"
          className="flex flex-wrap items-center gap-1.5 sm:gap-2 pb-6 mb-8 border-b border-[#123D29]/12"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 text-[11px] font-medium tracking-[0.15em] rounded-[2px] whitespace-nowrap cursor-pointer transition-all duration-200 ${
                  isActive
                    ? 'bg-[#123D29] text-[#FFFFFF] border border-[#123D29]'
                    : 'bg-transparent text-[#314A3D] border border-[#123D29]/14 hover:border-[#B99A62] hover:text-[#123D29]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-16 text-center bg-[#F8F7F1] border border-[#123D29]/10 rounded-[2px]">
            <p className="font-display text-[22px] text-[#123D29]">
              No items in {activeCategory} yet
            </p>
            <p className="mt-2 text-[14px] text-[#4A5B52]">
              Upload photos or videos for this category from the Admin Panel.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Dedicated Featured Videos Showcase (always visible on ALL & VIDEOS) */}
            {(activeCategory === 'ALL' || activeCategory === 'VIDEOS') &&
              siteData.gallery.some((g) => g.type === 'video' && g.videoUrl) && (
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="block h-px w-6 bg-[#B99A62]" aria-hidden="true" />
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#123D29]">
                      Featured Resort Videos
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {siteData.gallery
                      .filter((g) => g.type === 'video' && g.videoUrl)
                      .map((videoItem) => (
                        <VideoShowcaseCard key={videoItem.id} item={videoItem} />
                      ))}
                  </div>
                </div>
              )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {filteredItems.map((item, index) => (
                <GalleryTile
                  key={item.id}
                  item={item}
                  isWide={item.span === 'wide' && activeCategory === 'ALL'}
                  onClick={() => setLightboxIndex(index)}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onViewCompleteGallery}
            className="group min-h-[48px] inline-flex items-center gap-2.5 border border-[#123D29]/24 hover:border-[#B99A62] text-[#123D29] rounded-[2px] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] cursor-pointer transition-colors duration-200"
          >
            <span>View Complete Gallery</span>
            <ArrowRight
              className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-[100] bg-[#071810]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8 animate-backdrop-fade"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
        >
          <div className="flex items-center justify-between gap-4 text-[#EAE5D8]">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E6D5B3] tabular-nums">
              {activeLightboxItem.category} ·{' '}
              {String((lightboxIndex ?? 0) + 1).padStart(2, '0')} /{' '}
              {String(filteredItems.length).padStart(2, '0')}
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#F8F7F1]/25 hover:border-[#B99A62] text-[#FFFFFF] rounded-[2px] cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + filteredItems.length) % filteredItems.length
                  )
                }
                aria-label="Previous gallery item"
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 inline-flex items-center justify-center bg-[#0F2C1E]/80 border border-[#B99A62]/40 hover:border-[#B99A62] text-[#FFFFFF] rounded-[2px] cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
              </button>
            )}

            <div className="max-w-5xl max-h-full w-full flex items-center justify-center px-12 sm:px-16">
              <LightboxMedia item={activeLightboxItem} />
            </div>

            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % filteredItems.length
                  )
                }
                aria-label="Next gallery item"
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 inline-flex items-center justify-center bg-[#0F2C1E]/80 border border-[#B99A62]/40 hover:border-[#B99A62] text-[#FFFFFF] rounded-[2px] cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
              </button>
            )}
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-display text-[22px] text-[#FFFFFF]">
              {activeLightboxItem.title}
            </h3>
            <p className="mt-1 text-[13px] text-[#EAE5D8]/75">
              {activeLightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
