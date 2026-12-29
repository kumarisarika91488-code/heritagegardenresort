import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  isNavItemActive,
  Language,
  NavItem,
  RESORT_INFO,
  SITE_COPY,
} from '../data/navigation';
import { MobileDrawer } from './MobileDrawer';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: (presetTopic?: string) => void;
  onOpenAdmin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  language,
  onLanguageChange,
  onOpenBooking,
  onOpenAdmin,
}) => {
  const { contactLinks } = useSiteData();
  const copy = SITE_COPY[language];
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const closeTimeoutRef = useRef<number | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const langContainerRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const menuLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(target)
      ) {
        setOpenMenuId(null);
      }
      if (
        langContainerRef.current &&
        !langContainerRef.current.contains(target)
      ) {
        setIsLangOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (openMenuId) {
          const prevTrigger = triggerRefs.current[openMenuId];
          setOpenMenuId(null);
          prevTrigger?.focus();
        }
        if (isLangOpen) {
          setIsLangOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenuId, isLangOpen]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
    }, 170);
  };

  const handleMenuMouseEnter = (id: string) => {
    clearCloseTimeout();
    setIsLangOpen(false);
    setOpenMenuId(id);
  };

  const handleNavLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    event.preventDefault();
    setOpenMenuId(null);
    onNavigate(path);
  };

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    item: NavItem
  ) => {
    if (!item.megaMenu) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpenMenuId((prev) => (prev === item.id ? null : item.id));
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpenMenuId(item.id);
      window.setTimeout(() => {
        menuLinkRefs.current[0]?.focus();
      }, 30);
    }
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const validLinks = menuLinkRefs.current.filter(
      (el): el is HTMLAnchorElement => el !== null
    );
    if (!validLinks.length) return;
    const currentIndex = validLinks.indexOf(
      document.activeElement as HTMLAnchorElement
    );
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      validLinks[(currentIndex + 1) % validLinks.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      validLinks[
        (currentIndex - 1 + validLinks.length) % validLinks.length
      ]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      validLinks[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      validLinks[validLinks.length - 1]?.focus();
    }
  };

  const activeMegaItem = copy.navigation.find(
    (item) => item.id === openMenuId && item.megaMenu
  );
  menuLinkRefs.current = [];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#123D29] focus:text-[#F8F7F1] focus:px-4 focus:py-2 focus:text-xs focus:tracking-wider focus:rounded-[2px]"
      >
        {copy.skipToContent}
      </a>

      {/* Level 1: Slim Architectural Top Utility Bar — scrolls away smoothly */}
      <div className="hidden md:block bg-[#123D29] text-[#F8F7F1] border-b border-[#B99A62]/25">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 xl:px-14 h-[36px] flex items-center justify-between gap-6 text-[11px] font-medium tracking-[0.065em]">
          {/* Left: Subtle location indicator */}
          <div className="flex items-center gap-2 text-[#EAE5D8] whitespace-nowrap shrink-0">
            <MapPin
              className="w-3 h-3 text-[#B99A62] shrink-0"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <span>{copy.location}</span>
          </div>

          {/* Right: Direct phone, Contact / WhatsApp, Language switcher */}
          <div className="flex items-center gap-4 lg:gap-5 whitespace-nowrap shrink-0">
            <a
              href={contactLinks.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#EAE5D8] hover:text-[#FFFFFF] transition-colors duration-200 tabular-nums focus-visible:outline-1 focus-visible:outline-[#B99A62] focus-visible:outline-offset-2 rounded-[1px]"
            >
              <Phone
                className="w-3 h-3 text-[#B99A62] shrink-0"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{contactLinks.phoneDisplay}</span>
            </a>

            <span
              className="h-3 w-px bg-[#F8F7F1]/18"
              aria-hidden="true"
            />

            <div className="inline-flex items-center gap-2 text-[#EAE5D8]">
              <a
                href="#/contact"
                onClick={(e) => handleNavLinkClick(e, '/contact')}
                className="hover:text-[#FFFFFF] transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#B99A62] focus-visible:outline-offset-2 rounded-[1px]"
              >
                {copy.contactLabel}
              </a>
              <span className="text-[#B99A62]/55" aria-hidden="true">
                /
              </span>
              <a
                href={contactLinks.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#B99A62] focus-visible:outline-offset-2 rounded-[1px]"
              >
                <MessageCircle
                  className="w-3 h-3 text-[#B99A62] shrink-0"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>{copy.whatsappLabel}</span>
              </a>
            </div>

            <span
              className="h-3 w-px bg-[#F8F7F1]/18"
              aria-hidden="true"
            />

            {/* Real Language Switcher (English / Hindi) */}
            <div ref={langContainerRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setOpenMenuId(null);
                  setIsLangOpen((prev) => !prev);
                }}
                aria-expanded={isLangOpen}
                aria-haspopup="listbox"
                className="inline-flex items-center gap-1.5 text-[#EAE5D8] hover:text-[#FFFFFF] transition-colors duration-200 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#B99A62] focus-visible:outline-offset-2 rounded-[1px]"
              >
                <Globe
                  className="w-3 h-3 text-[#B99A62] shrink-0"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>{language === 'en' ? 'English' : 'हिन्दी'}</span>
                <ChevronDown
                  className={`w-3 h-3 text-[#B99A62]/85 transition-transform duration-200 ${
                    isLangOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>

              {isLangOpen && (
                <div
                  role="listbox"
                  aria-label="Select language"
                  className="absolute right-0 top-[calc(100%+10px)] z-[70] min-w-[142px] bg-[#FDFCF8] border border-[#B99A62]/35 border-t-[2px] border-t-[#B99A62] shadow-[0_18px_36px_-14px_rgba(18,61,41,0.22)] rounded-b-[2px] py-1 animate-mega-menu"
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={language === 'en'}
                    onClick={() => {
                      onLanguageChange('en');
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 text-[11.5px] tracking-[0.04em] transition-colors duration-150 cursor-pointer flex items-center justify-between ${
                      language === 'en'
                        ? 'text-[#123D29] font-semibold bg-[#F8F7F1]'
                        : 'text-[#4A5B52] hover:text-[#123D29] hover:bg-[#F8F7F1]/70'
                    }`}
                  >
                    <span>English</span>
                    {language === 'en' && (
                      <Check
                        className="w-3.5 h-3.5 text-[#7D6234]"
                        strokeWidth={1.8}
                      />
                    )}
                  </button>
                  <button
                    type="button"
                    role="option"
                    aria-selected={language === 'hi'}
                    onClick={() => {
                      onLanguageChange('hi');
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 text-[11.5px] tracking-[0.02em] transition-colors duration-150 cursor-pointer flex items-center justify-between ${
                      language === 'hi'
                        ? 'text-[#123D29] font-semibold bg-[#F8F7F1]'
                        : 'text-[#4A5B52] hover:text-[#123D29] hover:bg-[#F8F7F1]/70'
                    }`}
                  >
                    <span>हिन्दी</span>
                    {language === 'hi' && (
                      <Check
                        className="w-3.5 h-3.5 text-[#7D6234]"
                        strokeWidth={1.8}
                      />
                    )}
                  </button>
                </div>
              )}
            </div>

            {onOpenAdmin && (
              <>
                <span
                  className="h-3 w-px bg-[#F8F7F1]/18"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 text-[#E6D5B3] hover:text-[#FFFFFF] transition-colors duration-200 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#B99A62] focus-visible:outline-offset-2 rounded-[1px]"
                >
                  <Lock
                    className="w-3 h-3 text-[#B99A62] shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>Admin</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Subtle page scrim behind open desktop mega menu for editorial focus */}
      {activeMegaItem && (
        <div
          aria-hidden="true"
          onClick={() => setOpenMenuId(null)}
          className="hidden lg:block fixed inset-0 z-40 bg-[#0D271B]/18 backdrop-blur-[1px] animate-backdrop-fade"
        />
      )}

      {/* Level 2: Sticky Main Navigation Bar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border-b ${
          isScrolled
            ? 'bg-[#F8F7F1]/96 backdrop-blur-md border-[#B99A62]/35 shadow-[0_10px_30px_-16px_rgba(18,61,41,0.18)] border-t-2 border-t-[#123D29]'
            : 'bg-[#F8F7F1] border-[#123D29]/12 shadow-none border-t-0'
        }`}
      >
        <div
          ref={navContainerRef}
          onMouseLeave={scheduleClose}
          className="relative max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14"
        >
          {/* Three-zone symmetric grid keeps navigation mathematically centered on desktop */}
          <div
            className={`flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center gap-4 lg:gap-8 transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isScrolled
                ? 'h-[60px] lg:h-[66px]'
                : 'h-[68px] lg:h-[88px]'
            }`}
          >
            {/* LEFT ZONE: Exact uploaded Heritage Garden Resort logo — untouched colors & proportions */}
            <div className="flex items-center justify-start shrink-0">
              <a
                href="#/"
                onClick={(e) => handleNavLinkClick(e, '/')}
                aria-label={`${RESORT_INFO.brandName} — ${copy.navigation[0].label}`}
                className="group flex items-center py-1 pr-3 focus-visible:outline-2 focus-visible:outline-[#B99A62] focus-visible:outline-offset-4 rounded-[2px]"
              >
                <img
                  src={RESORT_INFO.logoSrc}
                  alt={RESORT_INFO.brandName}
                  className={`aspect-square w-auto object-contain mix-blend-multiply transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-90 ${
                    isScrolled
                      ? 'h-[48px] lg:h-[52px]'
                      : 'h-[54px] lg:h-[70px]'
                  }`}
                />
              </a>
            </div>

            {/* CENTER ZONE: Optically Centered Navigation Menu */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center justify-center gap-6 xl:gap-9 h-full"
            >
              {copy.navigation.map((item) => {
                const active = isNavItemActive(item, currentPath);
                const isOpen = openMenuId === item.id;
                const hasDropdown = Boolean(item.megaMenu);

                const typographyClass =
                  language === 'hi'
                    ? 'text-[13px] tracking-[0.03em]'
                    : 'text-[11.5px] tracking-[0.16em]';

                if (!hasDropdown) {
                  return (
                    <a
                      key={item.id}
                      href={`#${item.path}`}
                      onClick={(e) => handleNavLinkClick(e, item.path)}
                      onMouseEnter={() => {
                        clearCloseTimeout();
                        setOpenMenuId(null);
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`group relative h-full inline-flex items-center font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#B99A62] focus-visible:outline-offset-[-4px] ${typographyClass} ${
                        active
                          ? 'text-[#123D29]'
                          : 'text-[#314A3D] hover:text-[#123D29]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 h-[2px] bg-[#B99A62] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          active
                            ? 'w-full opacity-100'
                            : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-80'
                        }`}
                      />
                    </a>
                  );
                }

                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      triggerRefs.current[item.id] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    aria-controls={`mega-menu-${item.id}`}
                    onMouseEnter={() => handleMenuMouseEnter(item.id)}
                    onClick={() =>
                      setOpenMenuId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    onKeyDown={(e) => handleTriggerKeyDown(e, item)}
                    className={`group relative h-full inline-flex items-center gap-1.5 font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#B99A62] focus-visible:outline-offset-[-4px] ${typographyClass} ${
                      active || isOpen
                        ? 'text-[#123D29]'
                        : 'text-[#314A3D] hover:text-[#123D29]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'rotate-180 text-[#7D6234]'
                          : 'text-[#5A6B62] group-hover:text-[#123D29]'
                      }`}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 h-[2px] bg-[#B99A62] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        active || isOpen
                          ? 'w-full opacity-100'
                          : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-80'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* RIGHT ZONE: Primary Booking CTA + Tablet/Mobile Controls */}
            <div className="flex items-center justify-end gap-3 shrink-0">
              {/* Desktop Primary Booking Conversion Button */}
              <button
                type="button"
                onClick={() => {
                  setOpenMenuId(null);
                  onOpenBooking();
                }}
                className={`hidden lg:inline-flex items-center gap-2.5 bg-[#123D29] hover:bg-[#1B5138] active:scale-[0.985] text-[#FFFFFF] border border-[#B99A62]/75 hover:border-[#B99A62] rounded-[2px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group shadow-[0_2px_10px_-4px_rgba(18,61,41,0.32)] hover:shadow-[0_6px_18px_-6px_rgba(18,61,41,0.38)] focus-visible:outline-2 focus-visible:outline-[#B99A62] focus-visible:outline-offset-2 ${
                  isScrolled ? 'px-5 py-2.5' : 'px-6 py-3'
                } ${
                  language === 'hi'
                    ? 'text-[12.5px] tracking-[0.04em]'
                    : 'text-[11px] tracking-[0.16em]'
                }`}
              >
                <span>{copy.bookCta}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#B99A62] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 shrink-0"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>

              {/* Tablet Quick Booking CTA (visible sm to lg) */}
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="hidden sm:inline-flex lg:hidden items-center gap-2 bg-[#123D29] hover:bg-[#1B5138] active:scale-[0.985] text-[#FFFFFF] border border-[#B99A62]/75 rounded-[2px] px-4 py-2.5 text-[11px] font-medium tracking-[0.15em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200"
              >
                <span>{copy.bookCta}</span>
                <ArrowRight
                  className="w-3 h-3 text-[#B99A62] shrink-0"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>

              {/* Mobile / Tablet Refined Hamburger Trigger */}
              <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                aria-label={copy.openMenu}
                aria-expanded={isMobileOpen}
                aria-controls="mobile-navigation-drawer"
                className="lg:hidden inline-flex items-center justify-center gap-2.5 min-w-[44px] h-11 px-2 text-[#123D29] hover:bg-[#123D29]/[0.05] rounded-[2px] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B99A62] focus-visible:outline-offset-2"
              >
                <span className="hidden sm:inline text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#2D4438]">
                  {copy.menuLabel}
                </span>
                <span
                  className="flex flex-col items-end gap-[5px] w-6"
                  aria-hidden="true"
                >
                  <span className="block h-[1.5px] w-6 bg-[#123D29]" />
                  <span className="block h-[1.5px] w-4 bg-[#B99A62]" />
                  <span className="block h-[1.5px] w-6 bg-[#123D29]" />
                </span>
              </button>
            </div>
          </div>

          {/* Editorial Mega Menu Dropdown Panel */}
          {activeMegaItem && activeMegaItem.megaMenu && (
            <div
              id={`mega-menu-${activeMegaItem.id}`}
              role="menu"
              aria-label={activeMegaItem.megaMenu.title}
              onMouseEnter={clearCloseTimeout}
              onMouseLeave={scheduleClose}
              onKeyDown={handleMenuKeyDown}
              className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-full z-[60] w-[min(900px,calc(100%-3rem))] animate-mega-menu"
            >
              <div className="bg-[#FDFCF8] border border-[#B99A62]/30 border-t-[2px] border-t-[#B99A62] shadow-[0_28px_60px_-18px_rgba(18,61,41,0.22)] rounded-b-[2px] overflow-hidden">
                <div className="grid grid-cols-12">
                  {/* Left Editorial Column: Section title & concise description */}
                  <div className="col-span-5 bg-[#F8F7F1] px-9 py-8 flex flex-col justify-between border-r border-[#123D29]/10">
                    <div>
                      <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#7D6234] mb-3">
                        {activeMegaItem.megaMenu.kicker}
                      </p>
                      <h3 className="font-display text-[30px] leading-[1.15] font-normal text-[#123D29] mb-3.5">
                        {activeMegaItem.megaMenu.title}
                      </h3>
                      <p className="text-[13.5px] leading-[1.7] text-[#4A5B52]">
                        {activeMegaItem.megaMenu.description}
                      </p>
                    </div>

                    <a
                      ref={(el) => {
                        menuLinkRefs.current.push(el);
                      }}
                      href={`#${activeMegaItem.path}`}
                      role="menuitem"
                      onClick={(e) =>
                        handleNavLinkClick(e, activeMegaItem.path)
                      }
                      className="group mt-8 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#123D29] hover:text-[#7D6234] transition-colors duration-200 w-fit focus-visible:outline-2 focus-visible:outline-[#B99A62] focus-visible:outline-offset-4"
                    >
                      <span className="border-b border-[#B99A62]/80 pb-1">
                        {activeMegaItem.megaMenu.overviewLabel}
                      </span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  {/* Right Column: Curated numbered links + quiet concierge footer */}
                  <div className="col-span-7 flex flex-col justify-between bg-[#FDFCF8]">
                    <div className="p-5 lg:p-6 divide-y divide-[#123D29]/8">
                      {activeMegaItem.megaMenu.links.map((subItem, index) => {
                        const subActive = currentPath === subItem.path;
                        const num = String(index + 1).padStart(2, '0');
                        return (
                          <a
                            key={subItem.id}
                            ref={(el) => {
                              menuLinkRefs.current.push(el);
                            }}
                            href={`#${subItem.path}`}
                            role="menuitem"
                            onClick={(e) =>
                              handleNavLinkClick(e, subItem.path)
                            }
                            aria-current={subActive ? 'page' : undefined}
                            className={`group flex items-start justify-between gap-4 px-4 py-4 rounded-[2px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B99A62] focus-visible:outline-offset-[-2px] ${
                              subActive
                                ? 'bg-[#F8F7F1]'
                                : 'hover:bg-[#F8F7F1]/85'
                            }`}
                          >
                            <div className="flex items-start gap-4 min-w-0">
                              <span
                                aria-hidden="true"
                                className="mt-1 text-[11px] font-medium tabular-nums tracking-[0.06em] text-[#7D6234] shrink-0"
                              >
                                {num}
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2.5">
                                  <span className="font-display text-[18px] leading-[1.28] text-[#123D29] group-hover:text-[#183F2C] transition-colors duration-200">
                                    {subItem.label}
                                  </span>
                                  {subActive && (
                                    <span
                                      className="w-4 h-[1.5px] bg-[#B99A62]"
                                      aria-hidden="true"
                                    />
                                  )}
                                </div>
                                <p className="mt-1 text-[12.5px] leading-[1.55] text-[#4A5B52]">
                                  {subItem.description}
                                </p>
                              </div>
                            </div>
                            <ArrowRight
                              className="w-4 h-4 mt-1.5 text-[#B99A62] shrink-0 opacity-65 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-1"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </a>
                        );
                      })}
                    </div>

                    {/* Subtle Concierge Desk Strip */}
                    <div className="px-9 py-3.5 bg-[#F8F7F1]/60 border-t border-[#123D29]/8 flex items-center justify-between gap-4 text-[11.5px]">
                      <span className="uppercase tracking-[0.14em] text-[#4A5B52] font-medium">
                        {copy.conciergeDeskLabel}
                      </span>
                      <div className="flex items-center gap-4 text-[#123D29]">
                        <a
                          href={contactLinks.phoneHref}
                          className="inline-flex items-center gap-1.5 tabular-nums hover:text-[#7D6234] transition-colors"
                        >
                          <Phone
                            className="w-3 h-3 text-[#B99A62]"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <span>{contactLinks.phoneDisplay}</span>
                        </a>
                        <span
                          className="h-3 w-px bg-[#123D29]/15"
                          aria-hidden="true"
                        />
                        <a
                          href={contactLinks.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[#7D6234] transition-colors"
                        >
                          <MessageCircle
                            className="w-3 h-3 text-[#B99A62]"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <span>{copy.whatsappLabel}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <MobileDrawer
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        currentPath={currentPath}
        onNavigate={onNavigate}
        language={language}
        onLanguageChange={onLanguageChange}
        onOpenBooking={onOpenBooking}
        onOpenAdmin={onOpenAdmin}
      />
    </>
  );
};
