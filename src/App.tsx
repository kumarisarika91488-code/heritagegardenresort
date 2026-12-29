import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminPanel } from './components/AdminPanel';
import { BanquetSection } from './components/BanquetSection';
import { BookingEnquiryBar } from './components/BookingEnquiryBar';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { CtaBandSection } from './components/CtaBandSection';
import { DiningSection } from './components/DiningSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FacilitiesSection } from './components/FacilitiesSection';
import { FloatingUtilities } from './components/FloatingUtilities';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { PhilosophyPage } from './components/PhilosophyPage';
import { RoomDetailModal } from './components/RoomDetailModal';
import { RoomsSection } from './components/RoomsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WeddingsSection } from './components/WeddingsSection';
import {
  EditableRoom,
  SiteDataProvider,
  useSiteData,
} from './context/SiteDataContext';
import { Language } from './data/navigation';

function getInitialRoute(): string {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash && hash.startsWith('/')) {
    return hash;
  }
  return '/';
}

const ROUTE_TO_SECTION: Record<string, string> = {
  '/about': 'about',
  '/stay': 'rooms',
  '/stay/rooms-suites': 'rooms',
  '/stay/room-details': 'rooms',
  '/celebrations': 'weddings',
  '/celebrations/weddings': 'weddings',
  '/celebrations/wedding-lawn': 'weddings',
  '/celebrations/special-events': 'banquet',
  '/experiences': 'dining',
  '/experiences/dining': 'dining',
  '/experiences/facilities': 'facilities',
  '/experiences/gallery': 'gallery',
  '/contact': 'contact',
};

function AppContent() {
  const { isAdminLoggedIn } = useSiteData();
  const [currentPath, setCurrentPath] = useState<string>(() => getInitialRoute());
  const [language, setLanguage] = useState<Language>('en');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState<string | undefined>(undefined);
  const [selectedRoom, setSelectedRoom] = useState<EditableRoom | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [showMapsQuotaBanner, setShowMapsQuotaBanner] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(getInitialRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setShowMapsQuotaBanner(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (path: string) => {
    const wasOnAbout = currentPath === '/about';
    setCurrentPath(path);
    window.location.hash = `#${path}`;

    if (path === '/' || path === '/about') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const sectionId = ROUTE_TO_SECTION[path];
    if (sectionId) {
      if (wasOnAbout) {
        window.setTimeout(() => scrollToSection(sectionId), 60);
      } else {
        scrollToSection(sectionId);
      }
    }
  };

  const handleOpenBooking = (presetTopic?: string) => {
    setBookingTopic(presetTopic);
    setIsBookingOpen(true);
  };

  const handleOpenAdmin = () => {
    if (isAdminLoggedIn) {
      setIsAdminPanelOpen(true);
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F1] text-[#123D29] flex flex-col overflow-x-clip">
      {showMapsQuotaBanner && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[100] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Preserved Existing Header & Navigation */}
      <Header
        currentPath={currentPath}
        onNavigate={handleNavigate}
        language={language}
        onLanguageChange={setLanguage}
        onOpenBooking={handleOpenBooking}
        onOpenAdmin={handleOpenAdmin}
      />

      <main id="main-content" className="flex-1">
        {currentPath === '/about' ? (
          <PhilosophyPage onNavigate={handleNavigate} />
        ) : (
          <>
            <HeroSection
              onExplore={() => handleNavigate('/about')}
              onBookStay={() => handleOpenBooking('room-stay')}
            />

            <BookingEnquiryBar />

            <AboutSection onDiscoverStory={() => handleNavigate('/about')} />

            <RoomsSection
              onViewRoom={(room) => setSelectedRoom(room)}
              onEnquireRoom={(topic) => handleOpenBooking(topic)}
            />

            <WeddingsSection onNavigate={handleNavigate} />

            <BanquetSection
              onExploreSpaces={() =>
                handleNavigate('/celebrations/special-events')
              }
            />

            <DiningSection
              onExploreDining={() => handleNavigate('/experiences/dining')}
            />

            <FacilitiesSection onNavigate={handleNavigate} />

            <GallerySection
              onViewCompleteGallery={() =>
                handleNavigate('/experiences/gallery')
              }
            />

            <TestimonialsSection />

            <CtaBandSection
              onBookStay={() => handleOpenBooking('room-stay')}
              onContactTeam={() => handleNavigate('/contact')}
            />

            <ContactSection />
          </>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={(doc) => setLegalDoc(doc)}
        onOpenAdmin={handleOpenAdmin}
      />

      <FloatingUtilities />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        language={language}
        presetTopic={bookingTopic}
      />

      <RoomDetailModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
        onEnquire={(topic) => handleOpenBooking(topic)}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />

      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onSuccess={() => {
          setIsAdminLoginOpen(false);
          setIsAdminPanelOpen(true);
        }}
      />

      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SiteDataProvider>
        <AppContent />
      </SiteDataProvider>
    </ErrorBoundary>
  );
}
