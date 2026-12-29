import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  isNavItemActive,
  Language,
  RESORT_INFO,
  SITE_COPY,
} from '../data/navigation';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
  onNavigate: (path: string) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: (presetTopic?: string) => void;
  onOpenAdmin?: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  currentPath,
  onNavigate,
  language,
  onLanguageChange,
  onOpenBooking,
  onOpenAdmin,
}) => {
  const { contactLinks } = useSiteData();
  const copy = SITE_COPY[language];
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      const activeWithChildren = copy.navigation.find(
        (item) => item.megaMenu && isNavItemActive(item, currentPath)
      );
      setExpandedId(activeWithChildren ? activeWithChildren.id : null);
    }
  }, [isOpen, currentPath, copy.navigation]);

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    onClose();
  };

  return (
    <div
      id="mobile-navigation-drawer"
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[80] lg:hidden transition-[visibility] duration-300 ${
        isOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
      }`}
    >
      {/* Backdrop scrim */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[#0D271B]/52 backdrop-blur-[2px] transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Slide-in Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className={`absolute right-0 top-0 h-[100dvh] w-[min(400px,90vw)] bg-[#F8F7F1] border-l border-[#B99A62]/30 shadow-[-20px_0_52px_-16px_rgba(18,61,41,0.28)] flex flex-col transition-transform duration-[340ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Top Row: Original logo + Close */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#123D29]/12 shrink-0">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            aria-label={RESORT_INFO.brandName}
            className="flex items-center focus-visible:outline-2 focus-visible:outline-[#B99A62] rounded-[2px]"
          >
            <img
              src={RESORT_INFO.logoSrc}
              alt={RESORT_INFO.brandName}
              className="h-[50px] w-[50px] aspect-square object-contain mix-blend-multiply"
            />
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeMenu}
            className="inline-flex items-center justify-center w-11 h-11 text-[#123D29] hover:bg-[#123D29]/[0.06] rounded-[2px] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B99A62]"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Scrollable Navigation Links with Smooth CSS Grid Accordions */}
        <nav
          aria-label="Mobile navigation"
          className="flex-1 overflow-y-auto px-6 py-4"
        >
          <ul className="divide-y divide-[#123D29]/10">
            {copy.navigation.map((item) => {
              const active = isNavItemActive(item, currentPath);
              const isExpanded = expandedId === item.id;

              if (!item.megaMenu) {
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.path}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.path);
                      }}
                      aria-current={active ? 'page' : undefined}
                      className="flex items-center justify-between py-4 min-h-[54px] text-[#123D29] transition-colors duration-150 hover:text-[#7D6234]"
                    >
                      <span className="font-display text-[22px] leading-[1.2] font-normal">
                        {item.label}
                      </span>
                      {active && (
                        <span
                          className="w-6 h-[1.5px] bg-[#B99A62]"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className="w-full flex items-center justify-between py-4 min-h-[54px] text-left text-[#123D29] cursor-pointer transition-colors duration-150 hover:text-[#7D6234]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-display text-[22px] leading-[1.2] font-normal">
                        {item.label}
                      </span>
                      {active && !isExpanded && (
                        <span
                          className="w-4 h-[1.5px] bg-[#B99A62]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7D6234] transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Smooth CSS grid accordion collapse/expand */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isExpanded
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-4 pl-1 space-y-1">
                        <a
                          href={`#${item.path}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(item.path);
                          }}
                          className="block py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D6234] hover:text-[#123D29] transition-colors"
                        >
                          {item.megaMenu.overviewLabel}
                        </a>
                        {item.megaMenu.links.map((sub, index) => {
                          const subActive = currentPath === sub.path;
                          const num = String(index + 1).padStart(2, '0');
                          return (
                            <a
                              key={sub.id}
                              href={`#${sub.path}`}
                              onClick={(e) => {
                                e.preventDefault();
                                handleLinkClick(sub.path);
                              }}
                              aria-current={subActive ? 'page' : undefined}
                              className={`flex items-center justify-between py-2.5 px-2.5 -mx-2.5 rounded-[2px] min-h-[46px] text-[14.5px] transition-colors ${
                                subActive
                                  ? 'bg-[#EFECE2]/70 text-[#123D29] font-medium'
                                  : 'text-[#3F5248] hover:bg-[#EFECE2]/50 hover:text-[#123D29]'
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <span
                                  aria-hidden="true"
                                  className="text-[11px] tabular-nums text-[#7D6234]"
                                >
                                  {num}
                                </span>
                                <span>{sub.label}</span>
                              </span>
                              <ArrowRight
                                className="w-3.5 h-3.5 text-[#B99A62]"
                                strokeWidth={1.6}
                                aria-hidden="true"
                              />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Language Switcher Row */}
          <div className="mt-6 pt-5 border-t border-[#123D29]/10 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#4A5B52]">
              <Globe className="w-3.5 h-3.5 text-[#B99A62]" strokeWidth={1.6} />
              Language
            </span>
            <div className="inline-flex items-center gap-0.5 border border-[#123D29]/15 rounded-[2px] p-0.5 bg-[#FDFCF8]">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1.5 text-[11.5px] font-medium rounded-[1px] cursor-pointer transition-colors ${
                  language === 'en'
                    ? 'bg-[#123D29] text-[#F8F7F1]'
                    : 'text-[#4A5B52] hover:text-[#123D29]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('hi')}
                className={`px-3 py-1.5 text-[11.5px] font-medium rounded-[1px] cursor-pointer transition-colors ${
                  language === 'hi'
                    ? 'bg-[#123D29] text-[#F8F7F1]'
                    : 'text-[#4A5B52] hover:text-[#123D29]'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>
        </nav>

        {/* Bottom Thumb-Friendly Action Zone */}
        <div className="px-6 py-5 bg-[#FDFCF8] border-t border-[#B99A62]/30 shrink-0 space-y-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#123D29] hover:bg-[#1B5138] active:scale-[0.985] text-[#FFFFFF] border border-[#B99A62]/75 rounded-[2px] px-5 py-3 text-[11.5px] font-medium tracking-[0.16em] cursor-pointer transition-all duration-200"
          >
            <span>{copy.bookCta}</span>
            <ArrowRight
              className="w-4 h-4 text-[#B99A62]"
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={contactLinks.phoneHref}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 border border-[#123D29]/18 hover:border-[#B99A62] text-[#123D29] rounded-[2px] px-3 py-2 text-[12px] font-medium transition-colors duration-150"
            >
              <Phone className="w-3.5 h-3.5 text-[#7D6234]" strokeWidth={1.6} />
              <span>{copy.callNow}</span>
            </a>
            <a
              href={contactLinks.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 border border-[#123D29]/18 hover:border-[#B99A62] text-[#123D29] rounded-[2px] px-3 py-2 text-[12px] font-medium transition-colors duration-150"
            >
              <MessageCircle
                className="w-3.5 h-3.5 text-[#7D6234]"
                strokeWidth={1.6}
              />
              <span className="truncate">{copy.whatsappEnquiry}</span>
            </a>
          </div>

          <div className="pt-1 flex items-center justify-between gap-2 text-[11px] text-[#4A5B52]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[#B99A62]" strokeWidth={1.6} />
              <span>{copy.location}</span>
            </span>
            {onOpenAdmin && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAdmin();
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] border border-[#123D29]/15 text-[#123D29] font-medium hover:border-[#B99A62] cursor-pointer transition-colors"
              >
                <Lock className="w-3 h-3 text-[#7D6234]" strokeWidth={1.6} />
                <span>Admin</span>
              </button>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};
