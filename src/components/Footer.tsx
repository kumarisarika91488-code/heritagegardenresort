import React from 'react';
import {
  Globe,
  Instagram,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { RESORT_INFO } from '../data/navigation';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenLegal,
  onOpenAdmin,
}) => {
  const { contactLinks } = useSiteData();
  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0E2F20] text-[#EAE5D8] border-t border-[#B99A62]/30">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-14 pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#F8F7F1]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-[62px] h-[62px] rounded-full bg-[#F8F7F1] p-1 shrink-0 flex items-center justify-center">
                <img
                  src={RESORT_INFO.logoSrc}
                  alt={RESORT_INFO.brandName}
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <div>
                <p className="font-display text-[21px] leading-[1.2] text-[#FFFFFF]">
                  Heritage Garden Resort
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#E6D5B3]">
                  Dhanbad, Jharkhand
                </p>
              </div>
            </div>

            <p className="text-[13.5px] leading-[1.7] text-[#EAE5D8]/82 max-w-sm">
              A serene hospitality destination in Dhanbad crafted for
              memorable stays, grand weddings, curated gatherings, and peaceful
              moments surrounded by nature.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={contactLinks.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Heritage Garden Resort"
                className="w-9 h-9 inline-flex items-center justify-center rounded-[2px] border border-[#B99A62]/40 hover:border-[#B99A62] text-[#E6D5B3] hover:text-[#FFFFFF] transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href={contactLinks.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Heritage Garden Resort Website"
                className="w-9 h-9 inline-flex items-center justify-center rounded-[2px] border border-[#B99A62]/40 hover:border-[#B99A62] text-[#E6D5B3] hover:text-[#FFFFFF] transition-colors"
              >
                <Globe className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href={contactLinks.emailHref}
                aria-label="Email Heritage Garden Resort"
                className="w-9 h-9 inline-flex items-center justify-center rounded-[2px] border border-[#B99A62]/40 hover:border-[#B99A62] text-[#E6D5B3] hover:text-[#FFFFFF] transition-colors"
              >
                <Mail className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href={contactLinks.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Heritage Garden Resort Social"
                className="w-9 h-9 inline-flex items-center justify-center rounded-[2px] border border-[#B99A62]/40 hover:border-[#B99A62] text-[#E6D5B3] hover:text-[#FFFFFF] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E6D5B3] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-[13.5px] text-[#EAE5D8]/85">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Dining', path: '/experiences/dining' },
                { label: 'Facilities', path: '/experiences/facilities' },
                { label: 'Gallery', path: '/experiences/gallery' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={`#${link.path}`}
                    onClick={(e) => handleLink(e, link.path)}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Accommodation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E6D5B3] mb-5">
              Accommodation
            </h3>
            <ul className="space-y-3 text-[13.5px] text-[#EAE5D8]/85">
              {[
                { label: 'Rooms & Suites', path: '/stay/rooms-suites' },
                { label: 'Deluxe Room', path: '/stay/room-details' },
                { label: 'Premium Room', path: '/stay/room-details' },
                { label: 'Garden View Room', path: '/stay/room-details' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={`#${link.path}`}
                    onClick={(e) => handleLink(e, link.path)}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Celebrations */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E6D5B3] mb-5">
              Celebrations
            </h3>
            <ul className="space-y-3 text-[13.5px] text-[#EAE5D8]/85">
              {[
                { label: 'Weddings', path: '/celebrations/weddings' },
                { label: 'Wedding Lawn', path: '/celebrations/wedding-lawn' },
                { label: 'Reception', path: '/celebrations/weddings' },
                { label: 'Special Events', path: '/celebrations/special-events' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={`#${link.path}`}
                    onClick={(e) => handleLink(e, link.path)}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E6D5B3] mb-5">
              Reach Us
            </h3>
            <ul className="space-y-3.5 text-[13px] text-[#EAE5D8]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#B99A62] mt-1 shrink-0" />
                <span className="leading-[1.55]">
                  {contactLinks.fullAddress}
                </span>
              </li>
              <li>
                <a
                  href={contactLinks.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#FFFFFF] tabular-nums transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B99A62] shrink-0" />
                  <span>{contactLinks.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={contactLinks.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#FFFFFF] break-all transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#B99A62] shrink-0" />
                  <span>{contactLinks.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#EAE5D8]/70">
          <p>&copy; Heritage Garden Resort. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#FFFFFF] cursor-pointer transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#FFFFFF] cursor-pointer transition-colors"
            >
              Terms &amp; Conditions
            </button>
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-[#E6D5B3] hover:text-[#FFFFFF] cursor-pointer transition-colors"
              >
                <Lock className="w-3 h-3 text-[#B99A62]" strokeWidth={1.6} />
                <span>Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
