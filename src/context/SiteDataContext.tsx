import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  FIREBASE_ADMIN_EMAIL,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase/config';
import {
  normalizeVideoRefForFirestore,
  preparePhotoRefForFirestore,
} from '../firebase/storageService';
import {
  CELEBRATION_CARDS,
  FACILITIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
  HERO_SLIDES,
  MEDIA_ASSETS,
  PROVISIONAL_CONTACT,
  ROOM_CATEGORIES,
} from '../data/homepage';
import { RESORT_INFO } from '../data/navigation';
import { getMediaBlob, loadStateBackup } from '../utils/mediaStorage';

const LEGACY_STORAGE_KEY = 'hgr_site_data_v1';
const MIGRATED_FLAG_KEY = 'hgr_migrated_to_firestore_v1';
const ADMIN_AUTH_KEY = 'hgr_admin_authenticated';

export interface HeroContent {
  smallLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingText: string;
  backgroundImage: string;
  backgroundVideo: string;
}

export interface AboutContent {
  heading: string;
  paragraph: string;
  photo: string;
}

export interface EditableRoom {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  description: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  presetTopic: string;
  amenitiesNote: string;
  details: string[];
}

export interface CelebrationCategoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  path: string;
}

export interface CelebrationContent {
  heading: string;
  description: string;
  items: CelebrationCategoryItem[];
}

export interface ContactContent {
  name: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  websiteDisplay: string;
}

export interface SectionsContent {
  heroSlide2: string;
  heroSlide3: string;
  weddingsBackground: string;
  banquetHeading: string;
  banquetDescription: string;
  banquetPhoto: string;
  diningHeading: string;
  diningDescription: string;
  diningPhoto: string;
  facilitiesHeading: string;
}

export interface EditableFacility {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  path: string;
}

export interface SiteData {
  hero: HeroContent;
  about: AboutContent;
  rooms: EditableRoom[];
  celebrations: CelebrationContent;
  gallery: GalleryItem[];
  contact: ContactContent;
  sections: SectionsContent;
  facilities: EditableFacility[];
}

export const DEFAULT_SITE_DATA: SiteData = {
  hero: {
    smallLabel: 'Welcome to Heritage Garden Resort',
    headingLine1: 'Experience Luxury.',
    headingLine2: 'Embrace Nature.',
    supportingText:
      'Discover a beautiful destination where exceptional hospitality, memorable celebrations and peaceful surroundings come together.',
    backgroundImage: MEDIA_ASSETS.heroEstate,
    backgroundVideo: '',
  },
  about: {
    heading: 'Where Nature Meets Exceptional Hospitality',
    paragraph:
      'Welcome to Heritage Garden Resort, a destination designed to bring people together through memorable stays, beautiful surroundings and warm hospitality.',
    photo: MEDIA_ASSETS.gardenCourtyard,
  },
  rooms: ROOM_CATEGORIES.map((r) => ({
    id: r.id,
    name: r.name,
    subtitle: r.subtitle,
    price: '',
    description: r.shortDescription,
    fullDescription: r.fullDescription,
    image: r.image,
    imageAlt: r.imageAlt,
    imagePosition: r.imagePosition,
    presetTopic: r.presetTopic,
    amenitiesNote: r.amenitiesNote,
    details: r.details,
  })),
  celebrations: {
    heading: "Celebrate Life's Beautiful Moments",
    description:
      'From unforgettable weddings to intimate celebrations, discover a beautiful setting for your most special occasions.',
    items: [
      {
        id: 'wedding',
        title: 'Wedding',
        description:
          CELEBRATION_CARDS[0]?.description ??
          'Dedicated settings and warm hospitality crafted for timeless multi-day wedding ceremonies.',
        image: CELEBRATION_CARDS[0]?.image ?? MEDIA_ASSETS.weddingLawn,
        imageAlt: CELEBRATION_CARDS[0]?.imageAlt ?? 'Wedding celebrations lawn',
        path: '/celebrations/weddings',
      },
      {
        id: 'birthday',
        title: 'Birthday',
        description:
          'Joyful birthday gatherings, milestone evenings, and warm family hospitality surrounded by greenery.',
        image: CELEBRATION_CARDS[2]?.image ?? MEDIA_ASSETS.diningExperience,
        imageAlt:
          CELEBRATION_CARDS[2]?.imageAlt ?? 'Birthday celebration dining setting',
        path: '/celebrations/special-events',
      },
      {
        id: 'party',
        title: 'Party',
        description:
          'Elegant outdoor lawns and indoor spaces ready for receptions, anniversaries, and private parties.',
        image: CELEBRATION_CARDS[3]?.image ?? MEDIA_ASSETS.banquetHall,
        imageAlt:
          CELEBRATION_CARDS[3]?.imageAlt ?? 'Private party celebration hall',
        path: '/celebrations/special-events',
      },
    ],
  },
  gallery: GALLERY_ITEMS,
  contact: {
    name: PROVISIONAL_CONTACT.name,
    phoneDisplay: PROVISIONAL_CONTACT.phoneDisplay,
    whatsappNumber: RESORT_INFO.whatsappNumber,
    email: PROVISIONAL_CONTACT.email,
    addressLine1: PROVISIONAL_CONTACT.addressLine1,
    addressLine2: PROVISIONAL_CONTACT.addressLine2,
    websiteDisplay: PROVISIONAL_CONTACT.websiteDisplay,
  },
  sections: {
    heroSlide2: HERO_SLIDES[1]?.image ?? MEDIA_ASSETS.gardenCourtyard,
    heroSlide3: HERO_SLIDES[2]?.image ?? MEDIA_ASSETS.weddingLawn,
    weddingsBackground: MEDIA_ASSETS.weddingLawn,
    banquetHeading: 'Spaces Designed for Memorable Gatherings',
    banquetDescription:
      'Explore thoughtfully designed event spaces for celebrations, business meetings and special occasions. Verified hall capacities and setup details are confirmed directly by our events desk.',
    banquetPhoto: MEDIA_ASSETS.banquetHall,
    diningHeading: 'A Delightful Dining Experience',
    diningDescription:
      'Discover an inviting dining experience complemented by delicious food and warm hospitality. Connect with our team for current dining offerings, private family meals, and event catering arrangements.',
    diningPhoto: MEDIA_ASSETS.diningExperience,
    facilitiesHeading: 'Everything for a Memorable Experience',
  },
  facilities: FACILITIES.map((f) => ({
    id: f.id,
    title: f.title,
    description: f.description,
    image: f.image,
    imageAlt: f.imageAlt,
    path: f.path,
  })),
};

function sanitizeDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

function sanitizeId(raw: string, prefix = 'item'): string {
  const cleaned = raw
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 120);
  return cleaned || `${prefix}_${Date.now()}`;
}

function clampStr(val: string | undefined, max: number, fallback = ''): string {
  const str = typeof val === 'string' ? val.trim() : fallback;
  return str.slice(0, max);
}

function ensureSafePath(val: string | undefined): string {
  const clean = clampStr(val, 120, '/celebrations');
  return clean.startsWith('/') ? clean : `/${clean}`;
}

function ensureValidMediaOrFallback(
  val: string | undefined,
  fallback: string,
  allowEmpty = false,
  maxDataUrlChars = 260_000
): string {
  const trimmed = typeof val === 'string' ? val.trim() : '';
  if (!trimmed) return allowEmpty ? '' : fallback;
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('/assets/')
  ) {
    return trimmed.slice(0, 1500);
  }
  if (
    /^data:image\/(jpeg|jpg|png|webp);base64,/.test(trimmed) &&
    trimmed.length <= maxDataUrlChars
  ) {
    return trimmed;
  }
  return allowEmpty ? '' : fallback;
}

function ensureValidVideoOrEmpty(val: string | undefined): string {
  const normalized = normalizeVideoRefForFirestore(val);
  return normalized;
}

function readLegacyLocalDataSync(): Partial<SiteData> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<SiteData>;
  } catch {
    return null;
  }
}

export interface DerivedContactLinks {
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  whatsappHref: string;
  buildWhatsappHref: (message: string) => string;
  email: string;
  emailHref: string;
  addressLine1: string;
  addressLine2: string;
  fullAddress: string;
  websiteDisplay: string;
  websiteHref: string;
  googleMapsSearchUrl: string;
}

interface SiteDataContextValue {
  siteData: SiteData;
  contactLinks: DerivedContactLinks;
  isCloudLoading: boolean;
  isCloudConnected: boolean;
  authReady: boolean;
  firebaseUser: User | null;
  isFirebaseAdmin: boolean;
  isAdminLoggedIn: boolean;
  hasLocalDataToMigrate: boolean;
  signInAdminWithGoogle: () => Promise<void>;
  signOutFirebase: () => Promise<void>;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  updateHero: (hero: HeroContent) => Promise<void>;
  updateAbout: (about: AboutContent) => Promise<void>;
  updateRooms: (rooms: EditableRoom[]) => Promise<void>;
  updateCelebrations: (celebrations: CelebrationContent) => Promise<void>;
  updateGallery: (gallery: GalleryItem[]) => Promise<void>;
  updateContact: (contact: ContactContent) => Promise<void>;
  updateSections: (sections: SectionsContent) => Promise<void>;
  updateFacilities: (facilities: EditableFacility[]) => Promise<void>;
  migrateLocalDataToFirestore: (
    onStatus?: (message: string) => void
  ) => Promise<void>;
  resetAllData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Start with defaults (or legacy local data briefly before cloud snapshot arrives)
  const [siteData, setSiteData] = useState<SiteData>(() => {
    const legacy = readLegacyLocalDataSync();
    if (!legacy) return DEFAULT_SITE_DATA;
    return {
      hero: { ...DEFAULT_SITE_DATA.hero, ...(legacy.hero ?? {}) },
      about: { ...DEFAULT_SITE_DATA.about, ...(legacy.about ?? {}) },
      rooms:
        Array.isArray(legacy.rooms) && legacy.rooms.length > 0
          ? legacy.rooms
          : DEFAULT_SITE_DATA.rooms,
      celebrations: {
        ...DEFAULT_SITE_DATA.celebrations,
        ...(legacy.celebrations ?? {}),
        items:
          legacy.celebrations?.items && legacy.celebrations.items.length > 0
            ? legacy.celebrations.items
            : DEFAULT_SITE_DATA.celebrations.items,
      },
      gallery: Array.isArray(legacy.gallery)
        ? legacy.gallery
        : DEFAULT_SITE_DATA.gallery,
      contact: { ...DEFAULT_SITE_DATA.contact, ...(legacy.contact ?? {}) },
      sections: { ...DEFAULT_SITE_DATA.sections, ...(legacy.sections ?? {}) },
      facilities:
        Array.isArray(legacy.facilities) && legacy.facilities.length > 0
          ? legacy.facilities
          : DEFAULT_SITE_DATA.facilities,
    };
  });

  const [isCloudLoading, setIsCloudLoading] = useState<boolean>(true);
  const [isCloudConnected, setIsCloudConnected] = useState<boolean>(false);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [hasLocalDataToMigrate, setHasLocalDataToMigrate] = useState<boolean>(
    false
  );

  // Track which doc IDs currently exist in Firestore so updates use updateDoc cleanly
  const existingDocFlagsRef = useRef({
    hero: false,
    about: false,
    celebrations: false,
    contact: false,
    sections: false,
  });
  const existingRoomIdsRef = useRef<Set<string>>(new Set());
  const existingCelebrationIdsRef = useRef<Set<string>>(new Set());
  const existingGalleryIdsRef = useRef<Set<string>>(new Set());
  const existingFacilityIdsRef = useRef<Set<string>>(new Set());
  const existingGalleryUrlsRef = useRef<Map<string, { image: string; videoUrl: string }>>(
    new Map()
  );
  const collectionHadDocsRef = useRef({
    rooms: false,
    celebrations: false,
    gallery: false,
    facilities: false,
  });

  const isFirebaseAdmin = Boolean(
    firebaseUser?.emailVerified &&
      firebaseUser?.email?.toLowerCase() === FIREBASE_ADMIN_EMAIL.toLowerCase()
  );

  // Check for unmigrated browser-local data (localStorage or IndexedDB backup)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const alreadyMigrated =
          window.localStorage.getItem(MIGRATED_FLAG_KEY) === 'true';
        if (alreadyMigrated) return;
        const lsData = window.localStorage.getItem(LEGACY_STORAGE_KEY);
        const idbBackup = await loadStateBackup<SiteData>(LEGACY_STORAGE_KEY);
        if (!cancelled && (lsData || idbBackup)) {
          setHasLocalDataToMigrate(true);
        }
      } catch {
        // Ignore storage read errors
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Firebase Auth readiness gate
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Live Firestore real-time listeners (public published resort content)
  // Every phone and computer receives updates instantly when Admin clicks Save.
  useEffect(() => {
    const unsubs: Array<() => void> = [];
    let resolvedCount = 0;
    const markResolved = () => {
      resolvedCount += 1;
      setIsCloudConnected(true);
      if (resolvedCount >= 4) {
        setIsCloudLoading(false);
      }
    };

    // 1. Hero
    unsubs.push(
      onSnapshot(
        doc(db, 'site_content', 'hero'),
        (snap) => {
          existingDocFlagsRef.current.hero = snap.exists();
          if (snap.exists()) {
            const d = snap.data();
            setSiteData((prev) => ({
              ...prev,
              hero: {
                smallLabel:
                  typeof d.smallLabel === 'string'
                    ? d.smallLabel
                    : DEFAULT_SITE_DATA.hero.smallLabel,
                headingLine1:
                  typeof d.headingLine1 === 'string'
                    ? d.headingLine1
                    : DEFAULT_SITE_DATA.hero.headingLine1,
                headingLine2:
                  typeof d.headingLine2 === 'string'
                    ? d.headingLine2
                    : DEFAULT_SITE_DATA.hero.headingLine2,
                supportingText:
                  typeof d.supportingText === 'string'
                    ? d.supportingText
                    : DEFAULT_SITE_DATA.hero.supportingText,
                backgroundImage:
                  typeof d.backgroundImage === 'string' && d.backgroundImage
                    ? d.backgroundImage
                    : DEFAULT_SITE_DATA.hero.backgroundImage,
                backgroundVideo:
                  typeof d.backgroundVideo === 'string' ? d.backgroundVideo : '',
              },
            }));
          }
          markResolved();
        },
        (error) => {
          setIsCloudLoading(false);
          handleFirestoreError(error, OperationType.GET, 'site_content/hero');
        }
      )
    );

    // 2. About
    unsubs.push(
      onSnapshot(
        doc(db, 'site_content', 'about'),
        (snap) => {
          existingDocFlagsRef.current.about = snap.exists();
          if (snap.exists()) {
            const d = snap.data();
            setSiteData((prev) => ({
              ...prev,
              about: {
                heading:
                  typeof d.heading === 'string'
                    ? d.heading
                    : DEFAULT_SITE_DATA.about.heading,
                paragraph:
                  typeof d.paragraph === 'string'
                    ? d.paragraph
                    : DEFAULT_SITE_DATA.about.paragraph,
                photo:
                  typeof d.photo === 'string' && d.photo
                    ? d.photo
                    : DEFAULT_SITE_DATA.about.photo,
              },
            }));
          }
          markResolved();
        },
        (error) => {
          setIsCloudLoading(false);
          handleFirestoreError(error, OperationType.GET, 'site_content/about');
        }
      )
    );

    // 3. Celebrations Heading
    unsubs.push(
      onSnapshot(
        doc(db, 'site_content', 'celebrations'),
        (snap) => {
          existingDocFlagsRef.current.celebrations = snap.exists();
          if (snap.exists()) {
            const d = snap.data();
            setSiteData((prev) => ({
              ...prev,
              celebrations: {
                ...prev.celebrations,
                heading:
                  typeof d.heading === 'string'
                    ? d.heading
                    : DEFAULT_SITE_DATA.celebrations.heading,
                description:
                  typeof d.description === 'string'
                    ? d.description
                    : DEFAULT_SITE_DATA.celebrations.description,
              },
            }));
          }
          markResolved();
        },
        (error) => {
          setIsCloudLoading(false);
          handleFirestoreError(
            error,
            OperationType.GET,
            'site_content/celebrations'
          );
        }
      )
    );

    // 4. Contact
    unsubs.push(
      onSnapshot(
        doc(db, 'site_content', 'contact'),
        (snap) => {
          existingDocFlagsRef.current.contact = snap.exists();
          if (snap.exists()) {
            const d = snap.data();
            setSiteData((prev) => ({
              ...prev,
              contact: {
                name:
                  typeof d.name === 'string'
                    ? d.name
                    : DEFAULT_SITE_DATA.contact.name,
                phoneDisplay:
                  typeof d.phoneDisplay === 'string'
                    ? d.phoneDisplay
                    : DEFAULT_SITE_DATA.contact.phoneDisplay,
                whatsappNumber:
                  typeof d.whatsappNumber === 'string'
                    ? d.whatsappNumber
                    : DEFAULT_SITE_DATA.contact.whatsappNumber,
                email:
                  typeof d.email === 'string'
                    ? d.email
                    : DEFAULT_SITE_DATA.contact.email,
                addressLine1:
                  typeof d.addressLine1 === 'string'
                    ? d.addressLine1
                    : DEFAULT_SITE_DATA.contact.addressLine1,
                addressLine2:
                  typeof d.addressLine2 === 'string'
                    ? d.addressLine2
                    : DEFAULT_SITE_DATA.contact.addressLine2,
                websiteDisplay:
                  typeof d.websiteDisplay === 'string'
                    ? d.websiteDisplay
                    : DEFAULT_SITE_DATA.contact.websiteDisplay,
              },
            }));
          }
          markResolved();
        },
        (error) => {
          setIsCloudLoading(false);
          handleFirestoreError(error, OperationType.GET, 'site_content/contact');
        }
      )
    );

    // 5. Rooms
    unsubs.push(
      onSnapshot(
        query(collection(db, 'rooms'), orderBy('sortOrder', 'asc'), limit(50)),
        (snapshot) => {
          const nextIds = new Set<string>();
          const items: EditableRoom[] = snapshot.docs.map((snapDoc) => {
            nextIds.add(snapDoc.id);
            const d = snapDoc.data();
            return {
              id: snapDoc.id,
              name: typeof d.name === 'string' ? d.name : 'Resort Room',
              subtitle: typeof d.subtitle === 'string' ? d.subtitle : '',
              price: typeof d.price === 'string' ? d.price : '',
              description:
                typeof d.description === 'string' ? d.description : '',
              fullDescription:
                typeof d.fullDescription === 'string' ? d.fullDescription : '',
              image:
                typeof d.image === 'string' && d.image
                  ? d.image
                  : MEDIA_ASSETS.luxurySuite,
              imageAlt: typeof d.imageAlt === 'string' ? d.imageAlt : 'Resort room',
              imagePosition:
                typeof d.imagePosition === 'string'
                  ? d.imagePosition
                  : 'object-center',
              presetTopic:
                typeof d.presetTopic === 'string' ? d.presetTopic : 'room-stay',
              amenitiesNote:
                typeof d.amenitiesNote === 'string' ? d.amenitiesNote : '',
              details: Array.isArray(d.details)
                ? d.details.filter((x): x is string => typeof x === 'string')
                : [],
            };
          });
          existingRoomIdsRef.current = nextIds;
          if (items.length > 0) {
            collectionHadDocsRef.current.rooms = true;
            setSiteData((prev) => ({ ...prev, rooms: items }));
          } else if (collectionHadDocsRef.current.rooms) {
            setSiteData((prev) => ({ ...prev, rooms: [] }));
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'rooms');
        }
      )
    );

    // 6. Celebration Items (Wedding, Birthday, Party)
    unsubs.push(
      onSnapshot(
        query(
          collection(db, 'celebration_items'),
          orderBy('sortOrder', 'asc'),
          limit(20)
        ),
        (snapshot) => {
          const nextIds = new Set<string>();
          const items: CelebrationCategoryItem[] = snapshot.docs.map(
            (snapDoc) => {
              nextIds.add(snapDoc.id);
              const d = snapDoc.data();
              return {
                id: snapDoc.id,
                title: typeof d.title === 'string' ? d.title : 'Celebration',
                description:
                  typeof d.description === 'string' ? d.description : '',
                image:
                  typeof d.image === 'string' && d.image
                    ? d.image
                    : MEDIA_ASSETS.weddingLawn,
                imageAlt:
                  typeof d.imageAlt === 'string' ? d.imageAlt : 'Celebration',
                path:
                  typeof d.path === 'string'
                    ? d.path
                    : '/celebrations/special-events',
              };
            }
          );
          existingCelebrationIdsRef.current = nextIds;
          if (items.length > 0) {
            setSiteData((prev) => ({
              ...prev,
              celebrations: { ...prev.celebrations, items },
            }));
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'celebration_items');
        }
      )
    );

    // 7. Gallery
    unsubs.push(
      onSnapshot(
        query(collection(db, 'gallery'), orderBy('sortOrder', 'asc'), limit(200)),
        (snapshot) => {
          const nextIds = new Set<string>();
          const nextUrls = new Map<string, { image: string; videoUrl: string }>();
          const items: GalleryItem[] = snapshot.docs.map((snapDoc) => {
            nextIds.add(snapDoc.id);
            const d = snapDoc.data();
            const image =
              typeof d.image === 'string' && d.image
                ? d.image
                : MEDIA_ASSETS.heroEstate;
            const videoUrl = typeof d.videoUrl === 'string' ? d.videoUrl : '';
            nextUrls.set(snapDoc.id, { image, videoUrl });
            return {
              id: snapDoc.id,
              category: (d.category ?? 'GARDEN') as Exclude<
                GalleryCategory,
                'ALL'
              >,
              title: typeof d.title === 'string' ? d.title : 'Resort Photo',
              caption: typeof d.caption === 'string' ? d.caption : '',
              type: d.type === 'video' ? 'video' : 'image',
              image,
              imageAlt:
                typeof d.imageAlt === 'string' ? d.imageAlt : 'Resort gallery',
              videoUrl: videoUrl || undefined,
              span:
                d.span === 'wide' || d.span === 'tall' ? d.span : 'standard',
            };
          });
          existingGalleryIdsRef.current = nextIds;
          existingGalleryUrlsRef.current = nextUrls;
          if (items.length > 0) {
            collectionHadDocsRef.current.gallery = true;
            setSiteData((prev) => ({ ...prev, gallery: items }));
          } else if (collectionHadDocsRef.current.gallery) {
            setSiteData((prev) => ({ ...prev, gallery: [] }));
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'gallery');
        }
      )
    );

    // 8. Additional Homepage Sections (Hero slides 2-3, Weddings bg, Banquet, Dining, Facilities heading)
    unsubs.push(
      onSnapshot(
        doc(db, 'site_content', 'sections'),
        (snap) => {
          existingDocFlagsRef.current.sections = snap.exists();
          if (snap.exists()) {
            const d = snap.data();
            setSiteData((prev) => ({
              ...prev,
              sections: {
                heroSlide2:
                  typeof d.heroSlide2 === 'string' && d.heroSlide2
                    ? d.heroSlide2
                    : DEFAULT_SITE_DATA.sections.heroSlide2,
                heroSlide3:
                  typeof d.heroSlide3 === 'string' && d.heroSlide3
                    ? d.heroSlide3
                    : DEFAULT_SITE_DATA.sections.heroSlide3,
                weddingsBackground:
                  typeof d.weddingsBackground === 'string' && d.weddingsBackground
                    ? d.weddingsBackground
                    : DEFAULT_SITE_DATA.sections.weddingsBackground,
                banquetHeading:
                  typeof d.banquetHeading === 'string'
                    ? d.banquetHeading
                    : DEFAULT_SITE_DATA.sections.banquetHeading,
                banquetDescription:
                  typeof d.banquetDescription === 'string'
                    ? d.banquetDescription
                    : DEFAULT_SITE_DATA.sections.banquetDescription,
                banquetPhoto:
                  typeof d.banquetPhoto === 'string' && d.banquetPhoto
                    ? d.banquetPhoto
                    : DEFAULT_SITE_DATA.sections.banquetPhoto,
                diningHeading:
                  typeof d.diningHeading === 'string'
                    ? d.diningHeading
                    : DEFAULT_SITE_DATA.sections.diningHeading,
                diningDescription:
                  typeof d.diningDescription === 'string'
                    ? d.diningDescription
                    : DEFAULT_SITE_DATA.sections.diningDescription,
                diningPhoto:
                  typeof d.diningPhoto === 'string' && d.diningPhoto
                    ? d.diningPhoto
                    : DEFAULT_SITE_DATA.sections.diningPhoto,
                facilitiesHeading:
                  typeof d.facilitiesHeading === 'string'
                    ? d.facilitiesHeading
                    : DEFAULT_SITE_DATA.sections.facilitiesHeading,
              },
            }));
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.GET, 'site_content/sections');
        }
      )
    );

    // 9. Facilities Collection
    unsubs.push(
      onSnapshot(
        query(collection(db, 'facilities'), orderBy('sortOrder', 'asc'), limit(30)),
        (snapshot) => {
          const nextIds = new Set<string>();
          const items: EditableFacility[] = snapshot.docs.map((snapDoc) => {
            nextIds.add(snapDoc.id);
            const d = snapDoc.data();
            return {
              id: snapDoc.id,
              title: typeof d.title === 'string' ? d.title : 'Facility',
              description:
                typeof d.description === 'string' ? d.description : '',
              image:
                typeof d.image === 'string' && d.image
                  ? d.image
                  : MEDIA_ASSETS.gardenCourtyard,
              imageAlt:
                typeof d.imageAlt === 'string' ? d.imageAlt : 'Resort facility',
              path:
                typeof d.path === 'string' ? d.path : '/experiences/facilities',
            };
          });
          existingFacilityIdsRef.current = nextIds;
          if (items.length > 0) {
            collectionHadDocsRef.current.facilities = true;
            setSiteData((prev) => ({ ...prev, facilities: items }));
          } else if (collectionHadDocsRef.current.facilities) {
            setSiteData((prev) => ({ ...prev, facilities: [] }));
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'facilities');
        }
      )
    );

    return () => {
      unsubs.forEach((fn) => fn());
    };
  }, []);

  const requireAdminAuth = useCallback(() => {
    if (!auth.currentUser || !auth.currentUser.emailVerified) {
      throw new Error(
        'Please click "Connect Google Admin" at the top of the Admin Panel first so changes can be saved to Firebase Cloud.'
      );
    }
    if (
      auth.currentUser.email?.toLowerCase() !==
      FIREBASE_ADMIN_EMAIL.toLowerCase()
    ) {
      throw new Error(
        `Signed in as ${auth.currentUser.email}. Please sign in with ${FIREBASE_ADMIN_EMAIL} to save changes.`
      );
    }
  }, []);

  const signInAdminWithGoogle = useCallback(async () => {
    const result = await signInWithPopup(auth, googleProvider);
    if (
      result.user.email?.toLowerCase() !== FIREBASE_ADMIN_EMAIL.toLowerCase()
    ) {
      await signOut(auth);
      throw new Error(
        `Please sign in with the authorized owner account (${FIREBASE_ADMIN_EMAIL}).`
      );
    }
  }, []);

  const signOutFirebase = useCallback(async () => {
    await signOut(auth);
  }, []);

  const updateHero = useCallback(
    async (hero: HeroContent) => {
      requireAdminAuth();
      const imageUrl = ensureValidMediaOrFallback(
        await preparePhotoRefForFirestore(hero.backgroundImage, 180_000),
        DEFAULT_SITE_DATA.hero.backgroundImage,
        false
      );
      const videoUrl = ensureValidVideoOrEmpty(hero.backgroundVideo);
      const payload = {
        smallLabel: clampStr(
          hero.smallLabel,
          120,
          DEFAULT_SITE_DATA.hero.smallLabel
        ),
        headingLine1: clampStr(
          hero.headingLine1,
          120,
          DEFAULT_SITE_DATA.hero.headingLine1
        ),
        headingLine2: clampStr(hero.headingLine2, 120, ''),
        supportingText: clampStr(hero.supportingText, 600, ''),
        backgroundImage: imageUrl,
        backgroundVideo: videoUrl,
        updatedAt: serverTimestamp(),
      };
      const targetRef = doc(db, 'site_content', 'hero');
      try {
        if (existingDocFlagsRef.current.hero) {
          await updateDoc(targetRef, payload);
        } else {
          await setDoc(targetRef, payload);
          existingDocFlagsRef.current.hero = true;
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'site_content/hero');
      }
    },
    [requireAdminAuth]
  );

  const updateAbout = useCallback(
    async (about: AboutContent) => {
      requireAdminAuth();
      const photoUrl = ensureValidMediaOrFallback(
        await preparePhotoRefForFirestore(about.photo, 180_000),
        DEFAULT_SITE_DATA.about.photo,
        false
      );
      const payload = {
        heading: clampStr(about.heading, 180, DEFAULT_SITE_DATA.about.heading),
        paragraph: clampStr(
          about.paragraph,
          3000,
          DEFAULT_SITE_DATA.about.paragraph
        ),
        photo: photoUrl,
        updatedAt: serverTimestamp(),
      };
      const targetRef = doc(db, 'site_content', 'about');
      try {
        if (existingDocFlagsRef.current.about) {
          await updateDoc(targetRef, payload);
        } else {
          await setDoc(targetRef, payload);
          existingDocFlagsRef.current.about = true;
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'site_content/about');
      }
    },
    [requireAdminAuth]
  );

  const updateRooms = useCallback(
    async (rooms: EditableRoom[]) => {
      requireAdminAuth();
      const incomingIds = new Set<string>();

      for (let i = 0; i < rooms.length; i += 1) {
        const room = rooms[i];
        const safeId = sanitizeId(room.id, 'room');
        incomingIds.add(safeId);
        const imageUrl = ensureValidMediaOrFallback(
          await preparePhotoRefForFirestore(room.image, 180_000),
          MEDIA_ASSETS.luxurySuite,
          false
        );
        const details = (room.details || [])
          .filter((d) => typeof d === 'string' && d.trim().length > 0)
          .slice(0, 20)
          .map((d) => d.trim().slice(0, 250));
        const mutableFields = {
          name: clampStr(room.name, 120, 'Resort Room'),
          subtitle: clampStr(room.subtitle, 120, ''),
          price: clampStr(room.price, 80, ''),
          description: clampStr(room.description, 1000, ''),
          fullDescription: clampStr(
            room.fullDescription || room.description,
            2500,
            ''
          ),
          image: imageUrl,
          imageAlt: clampStr(room.imageAlt || room.name, 240, 'Resort room'),
          imagePosition: clampStr(room.imagePosition, 40, 'object-center'),
          presetTopic: clampStr(room.presetTopic, 60, 'room-stay'),
          amenitiesNote: clampStr(room.amenitiesNote, 400, ''),
          details,
          sortOrder: i,
          updatedAt: serverTimestamp(),
        };

        const targetRef = doc(db, 'rooms', safeId);
        try {
          if (existingRoomIdsRef.current.has(safeId)) {
            await updateDoc(targetRef, mutableFields);
          } else {
            await setDoc(targetRef, { id: safeId, ...mutableFields });
            existingRoomIdsRef.current.add(safeId);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `rooms/${safeId}`);
        }
      }

      // Delete rooms removed in Admin Panel
      for (const oldId of Array.from(existingRoomIdsRef.current)) {
        if (!incomingIds.has(oldId)) {
          try {
            await deleteDoc(doc(db, 'rooms', oldId));
            existingRoomIdsRef.current.delete(oldId);
          } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `rooms/${oldId}`);
          }
        }
      }
    },
    [requireAdminAuth]
  );

  const updateCelebrations = useCallback(
    async (celebrations: CelebrationContent) => {
      requireAdminAuth();
      const metaPayload = {
        heading: clampStr(
          celebrations.heading,
          180,
          DEFAULT_SITE_DATA.celebrations.heading
        ),
        description: clampStr(
          celebrations.description,
          1200,
          DEFAULT_SITE_DATA.celebrations.description
        ),
        updatedAt: serverTimestamp(),
      };
      const metaRef = doc(db, 'site_content', 'celebrations');
      try {
        if (existingDocFlagsRef.current.celebrations) {
          await updateDoc(metaRef, metaPayload);
        } else {
          await setDoc(metaRef, metaPayload);
          existingDocFlagsRef.current.celebrations = true;
        }
      } catch (error) {
        handleFirestoreError(
          error,
          OperationType.WRITE,
          'site_content/celebrations'
        );
      }

      const incomingIds = new Set<string>();
      for (let i = 0; i < celebrations.items.length; i += 1) {
        const item = celebrations.items[i];
        const safeId = sanitizeId(item.id, 'cel');
        incomingIds.add(safeId);
        const imageUrl = ensureValidMediaOrFallback(
          await preparePhotoRefForFirestore(item.image, 180_000),
          MEDIA_ASSETS.weddingLawn,
          false
        );
        const mutableFields = {
          title: clampStr(item.title, 100, 'Celebration'),
          description: clampStr(item.description, 800, ''),
          image: imageUrl,
          imageAlt: clampStr(item.imageAlt || item.title, 240, 'Celebration'),
          path: ensureSafePath(item.path),
          sortOrder: i,
          updatedAt: serverTimestamp(),
        };
        const targetRef = doc(db, 'celebration_items', safeId);
        try {
          if (existingCelebrationIdsRef.current.has(safeId)) {
            await updateDoc(targetRef, mutableFields);
          } else {
            await setDoc(targetRef, { id: safeId, ...mutableFields });
            existingCelebrationIdsRef.current.add(safeId);
          }
        } catch (error) {
          handleFirestoreError(
            error,
            OperationType.WRITE,
            `celebration_items/${safeId}`
          );
        }
      }

      for (const oldId of Array.from(existingCelebrationIdsRef.current)) {
        if (!incomingIds.has(oldId)) {
          try {
            await deleteDoc(doc(db, 'celebration_items', oldId));
            existingCelebrationIdsRef.current.delete(oldId);
          } catch (error) {
            handleFirestoreError(
              error,
              OperationType.DELETE,
              `celebration_items/${oldId}`
            );
          }
        }
      }
    },
    [requireAdminAuth]
  );

  const updateGallery = useCallback(
    async (gallery: GalleryItem[]) => {
      requireAdminAuth();
      const incomingIds = new Set<string>();
      const validCats = new Set([
        'ROOMS',
        'WEDDINGS',
        'GARDEN',
        'EVENTS',
        'DINING',
        'VIDEOS',
      ]);

      for (let i = 0; i < gallery.length; i += 1) {
        const item = gallery[i];
        const safeId = sanitizeId(item.id, 'gal');
        incomingIds.add(safeId);
        const imageUrl = ensureValidMediaOrFallback(
          await preparePhotoRefForFirestore(item.image, 160_000),
          MEDIA_ASSETS.heroEstate,
          false
        );
        const videoUrl = ensureValidVideoOrEmpty(item.videoUrl);
        const safeCat = validCats.has(item.category) ? item.category : 'GARDEN';
        const safeSpan =
          item.span === 'wide' || item.span === 'tall' ? item.span : 'standard';

        const mutableFields = {
          category: safeCat,
          title: clampStr(item.title, 140, 'Resort Photo'),
          caption: clampStr(item.caption, 400, ''),
          type: item.type === 'video' ? 'video' : 'image',
          image: imageUrl,
          imageAlt: clampStr(item.imageAlt || item.title, 240, 'Resort gallery'),
          videoUrl,
          span: safeSpan,
          sortOrder: i,
          updatedAt: serverTimestamp(),
        };
        const targetRef = doc(db, 'gallery', safeId);
        try {
          if (existingGalleryIdsRef.current.has(safeId)) {
            await updateDoc(targetRef, mutableFields);
          } else {
            await setDoc(targetRef, {
              id: safeId,
              ...mutableFields,
              createdAt: serverTimestamp(),
            });
            existingGalleryIdsRef.current.add(safeId);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `gallery/${safeId}`);
        }
      }

      // Delete removed items from Firestore
      for (const oldId of Array.from(existingGalleryIdsRef.current)) {
        if (!incomingIds.has(oldId)) {
          try {
            await deleteDoc(doc(db, 'gallery', oldId));
            existingGalleryIdsRef.current.delete(oldId);
            existingGalleryUrlsRef.current.delete(oldId);
          } catch (error) {
            handleFirestoreError(
              error,
              OperationType.DELETE,
              `gallery/${oldId}`
            );
          }
        }
      }
    },
    [requireAdminAuth]
  );

  const updateContact = useCallback(
    async (contact: ContactContent) => {
      requireAdminAuth();
      const rawWa = contact.whatsappNumber.replace(/[^0-9+\-\s]/g, '');
      const payload = {
        name: clampStr(contact.name, 120, DEFAULT_SITE_DATA.contact.name),
        phoneDisplay: clampStr(
          contact.phoneDisplay,
          40,
          DEFAULT_SITE_DATA.contact.phoneDisplay
        ),
        whatsappNumber: clampStr(
          rawWa || sanitizeDigits(contact.phoneDisplay) || '919831799925',
          24,
          '919831799925'
        ),
        email: clampStr(contact.email, 160, DEFAULT_SITE_DATA.contact.email),
        addressLine1: clampStr(contact.addressLine1, 240, ''),
        addressLine2: clampStr(contact.addressLine2, 240, ''),
        websiteDisplay: clampStr(contact.websiteDisplay, 120, 'hgresorts.in'),
        updatedAt: serverTimestamp(),
      };
      const targetRef = doc(db, 'site_content', 'contact');
      try {
        if (existingDocFlagsRef.current.contact) {
          await updateDoc(targetRef, payload);
        } else {
          await setDoc(targetRef, payload);
          existingDocFlagsRef.current.contact = true;
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'site_content/contact');
      }
    },
    [requireAdminAuth]
  );

  const updateSections = useCallback(
    async (sections: SectionsContent) => {
      requireAdminAuth();
      const payload = {
        heroSlide2: ensureValidMediaOrFallback(
          await preparePhotoRefForFirestore(sections.heroSlide2, 135_000),
          DEFAULT_SITE_DATA.sections.heroSlide2,
          false,
          180_000
        ),
        heroSlide3: ensureValidMediaOrFallback(
          await preparePhotoRefForFirestore(sections.heroSlide3, 135_000),
          DEFAULT_SITE_DATA.sections.heroSlide3,
          false,
          180_000
        ),
        weddingsBackground: ensureValidMediaOrFallback(
          await preparePhotoRefForFirestore(sections.weddingsBackground, 135_000),
          DEFAULT_SITE_DATA.sections.weddingsBackground,
          false,
          180_000
        ),
        banquetHeading: clampStr(
          sections.banquetHeading,
          180,
          DEFAULT_SITE_DATA.sections.banquetHeading
        ),
        banquetDescription: clampStr(sections.banquetDescription, 1200, ''),
        banquetPhoto: ensureValidMediaOrFallback(
          await preparePhotoRefForFirestore(sections.banquetPhoto, 135_000),
          DEFAULT_SITE_DATA.sections.banquetPhoto,
          false,
          180_000
        ),
        diningHeading: clampStr(
          sections.diningHeading,
          180,
          DEFAULT_SITE_DATA.sections.diningHeading
        ),
        diningDescription: clampStr(sections.diningDescription, 1200, ''),
        diningPhoto: ensureValidMediaOrFallback(
          await preparePhotoRefForFirestore(sections.diningPhoto, 135_000),
          DEFAULT_SITE_DATA.sections.diningPhoto,
          false,
          180_000
        ),
        facilitiesHeading: clampStr(
          sections.facilitiesHeading,
          180,
          DEFAULT_SITE_DATA.sections.facilitiesHeading
        ),
        updatedAt: serverTimestamp(),
      };
      const targetRef = doc(db, 'site_content', 'sections');
      try {
        if (existingDocFlagsRef.current.sections) {
          await updateDoc(targetRef, payload);
        } else {
          await setDoc(targetRef, payload);
          existingDocFlagsRef.current.sections = true;
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'site_content/sections');
      }
    },
    [requireAdminAuth]
  );

  const updateFacilities = useCallback(
    async (facilities: EditableFacility[]) => {
      requireAdminAuth();
      const incomingIds = new Set<string>();
      for (let i = 0; i < facilities.length; i += 1) {
        const fac = facilities[i];
        const safeId = sanitizeId(fac.id, 'fac');
        incomingIds.add(safeId);
        const imageUrl = ensureValidMediaOrFallback(
          await preparePhotoRefForFirestore(fac.image, 180_000),
          MEDIA_ASSETS.gardenCourtyard,
          false
        );
        const mutableFields = {
          title: clampStr(fac.title, 100, 'Facility'),
          description: clampStr(fac.description, 500, ''),
          image: imageUrl,
          imageAlt: clampStr(fac.imageAlt || fac.title, 240, 'Resort facility'),
          path: ensureSafePath(fac.path),
          sortOrder: i,
          updatedAt: serverTimestamp(),
        };
        const targetRef = doc(db, 'facilities', safeId);
        try {
          if (existingFacilityIdsRef.current.has(safeId)) {
            await updateDoc(targetRef, mutableFields);
          } else {
            await setDoc(targetRef, { id: safeId, ...mutableFields });
            existingFacilityIdsRef.current.add(safeId);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `facilities/${safeId}`);
        }
      }

      for (const oldId of Array.from(existingFacilityIdsRef.current)) {
        if (!incomingIds.has(oldId)) {
          try {
            await deleteDoc(doc(db, 'facilities', oldId));
            existingFacilityIdsRef.current.delete(oldId);
          } catch (error) {
            handleFirestoreError(
              error,
              OperationType.DELETE,
              `facilities/${oldId}`
            );
          }
        }
      }
    },
    [requireAdminAuth]
  );

  const migrateLocalDataToFirestore = useCallback(
    async (onStatus?: (message: string) => void) => {
      requireAdminAuth();
      onStatus?.('Reading saved browser data...');
      const backup = await loadStateBackup<SiteData>(LEGACY_STORAGE_KEY);
      const legacy = readLegacyLocalDataSync();
      const source: SiteData = {
        hero: {
          ...DEFAULT_SITE_DATA.hero,
          ...(legacy?.hero ?? {}),
          ...(backup?.hero ?? {}),
        },
        about: {
          ...DEFAULT_SITE_DATA.about,
          ...(legacy?.about ?? {}),
          ...(backup?.about ?? {}),
        },
        rooms:
          backup?.rooms && backup.rooms.length > 0
            ? backup.rooms
            : legacy?.rooms && legacy.rooms.length > 0
              ? legacy.rooms
              : DEFAULT_SITE_DATA.rooms,
        celebrations: {
          ...DEFAULT_SITE_DATA.celebrations,
          ...(legacy?.celebrations ?? {}),
          ...(backup?.celebrations ?? {}),
          items:
            backup?.celebrations?.items && backup.celebrations.items.length > 0
              ? backup.celebrations.items
              : legacy?.celebrations?.items &&
                  legacy.celebrations.items.length > 0
                ? legacy.celebrations.items
                : DEFAULT_SITE_DATA.celebrations.items,
        },
        gallery:
          backup?.gallery && backup.gallery.length > 0
            ? backup.gallery
            : legacy?.gallery && legacy.gallery.length > 0
              ? legacy.gallery
              : DEFAULT_SITE_DATA.gallery,
        contact: {
          ...DEFAULT_SITE_DATA.contact,
          ...(legacy?.contact ?? {}),
          ...(backup?.contact ?? {}),
        },
        sections: {
          ...DEFAULT_SITE_DATA.sections,
          ...(legacy?.sections ?? {}),
          ...(backup?.sections ?? {}),
        },
        facilities:
          backup?.facilities && backup.facilities.length > 0
            ? backup.facilities
            : legacy?.facilities && legacy.facilities.length > 0
              ? legacy.facilities
              : DEFAULT_SITE_DATA.facilities,
      };

      onStatus?.('Uploading Hero section to Firebase...');
      await updateHero(source.hero);

      onStatus?.('Uploading About Us section to Firebase...');
      await updateAbout(source.about);

      onStatus?.('Uploading Rooms to Firebase...');
      await updateRooms(source.rooms);

      onStatus?.('Uploading Celebration section to Firebase...');
      await updateCelebrations(source.celebrations);

      onStatus?.('Saving compressed Gallery photos to Firestore...');
      await updateGallery(source.gallery);

      onStatus?.('Saving Contact details to Firestore...');
      await updateContact(source.contact);

      onStatus?.('Saving Banquet, Dining & Hero slides to Firestore...');
      await updateSections(source.sections);

      onStatus?.('Saving Facilities to Firestore...');
      await updateFacilities(source.facilities);

      try {
        window.localStorage.setItem(MIGRATED_FLAG_KEY, 'true');
      } catch {
        // Ignore
      }
      setHasLocalDataToMigrate(false);
      onStatus?.('All browser data moved to Firebase successfully!');
    },
    [
      requireAdminAuth,
      updateHero,
      updateAbout,
      updateRooms,
      updateCelebrations,
      updateGallery,
      updateContact,
      updateSections,
      updateFacilities,
    ]
  );

  const resetAllData = useCallback(async () => {
    requireAdminAuth();
    await updateHero(DEFAULT_SITE_DATA.hero);
    await updateAbout(DEFAULT_SITE_DATA.about);
    await updateRooms(DEFAULT_SITE_DATA.rooms);
    await updateCelebrations(DEFAULT_SITE_DATA.celebrations);
    await updateGallery(DEFAULT_SITE_DATA.gallery);
    await updateContact(DEFAULT_SITE_DATA.contact);
    await updateSections(DEFAULT_SITE_DATA.sections);
    await updateFacilities(DEFAULT_SITE_DATA.facilities);
  }, [
    requireAdminAuth,
    updateHero,
    updateAbout,
    updateRooms,
    updateCelebrations,
    updateGallery,
    updateContact,
    updateSections,
    updateFacilities,
  ]);

  const loginAdmin = useCallback((password: string) => {
    if (password.trim() === '1234') {
      setIsAdminLoggedIn(true);
      try {
        window.sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      } catch {
        // Ignore
      }
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminLoggedIn(false);
    try {
      window.sessionStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const contactLinks = useMemo<DerivedContactLinks>(() => {
    const { contact } = siteData;
    const phoneDigits = sanitizeDigits(contact.phoneDisplay);
    const whatsappDigits =
      sanitizeDigits(contact.whatsappNumber) || phoneDigits || '919831799925';
    const phoneHref = phoneDigits
      ? `tel:+${phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits}`
      : 'tel:+919831799925';
    const buildWhatsappHref = (message: string) =>
      `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
    const fullAddress = [contact.addressLine1, contact.addressLine2]
      .filter(Boolean)
      .join(' ');
    const websiteClean = contact.websiteDisplay.replace(/^https?:\/\//, '');

    return {
      phoneDisplay: contact.phoneDisplay || '+91 98317 99925',
      phoneHref,
      whatsappDigits,
      whatsappHref: buildWhatsappHref(
        'Hello Heritage Garden Resort, I would like to enquire about a stay or celebration.'
      ),
      buildWhatsappHref,
      email: contact.email || 'business@hgresorts.in',
      emailHref: `mailto:${contact.email || 'business@hgresorts.in'}`,
      addressLine1: contact.addressLine1,
      addressLine2: contact.addressLine2,
      fullAddress,
      websiteDisplay: websiteClean || 'hgresorts.in',
      websiteHref: `https://${websiteClean || 'hgresorts.in'}`,
      googleMapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `Heritage Garden Resort ${fullAddress}`
      )}`,
    };
  }, [siteData]);

  const value = useMemo<SiteDataContextValue>(
    () => ({
      siteData,
      contactLinks,
      isCloudLoading,
      isCloudConnected,
      authReady,
      firebaseUser,
      isFirebaseAdmin,
      isAdminLoggedIn,
      hasLocalDataToMigrate,
      signInAdminWithGoogle,
      signOutFirebase,
      loginAdmin,
      logoutAdmin,
      updateHero,
      updateAbout,
      updateRooms,
      updateCelebrations,
      updateGallery,
      updateContact,
      updateSections,
      updateFacilities,
      migrateLocalDataToFirestore,
      resetAllData,
    }),
    [
      siteData,
      contactLinks,
      isCloudLoading,
      isCloudConnected,
      authReady,
      firebaseUser,
      isFirebaseAdmin,
      isAdminLoggedIn,
      hasLocalDataToMigrate,
      signInAdminWithGoogle,
      signOutFirebase,
      loginAdmin,
      logoutAdmin,
      updateHero,
      updateAbout,
      updateRooms,
      updateCelebrations,
      updateGallery,
      updateContact,
      updateSections,
      updateFacilities,
      migrateLocalDataToFirestore,
      resetAllData,
    ]
  );

  return (
    <SiteDataContext.Provider value={value}>
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}

/**
 * Resolves Firebase Storage HTTPS URLs, static paths, data URLs, and legacy
 * IndexedDB blob refs (`idb:...`) into a browser-renderable src URL.
 */
export function useMediaUrl(ref: string | undefined): string {
  const [resolved, setResolved] = useState<string>(() => {
    if (!ref) return '';
    return ref.startsWith('idb:') ? '' : ref;
  });

  useEffect(() => {
    if (!ref) {
      setResolved('');
      return;
    }
    if (!ref.startsWith('idb:')) {
      setResolved(ref);
      return;
    }

    let cancelled = false;
    let objectUrl: string | null = null;

    (async () => {
      try {
        const blob = await getMediaBlob(ref);
        if (!cancelled && blob) {
          objectUrl = URL.createObjectURL(blob);
          setResolved(objectUrl);
        }
      } catch {
        if (!cancelled) setResolved('');
      }
    })();

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [ref]);

  return resolved;
}
