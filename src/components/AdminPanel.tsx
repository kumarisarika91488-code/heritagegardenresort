import React, { useEffect, useRef, useState } from 'react';
import {
  BedDouble,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Home,
  Images,
  Info,
  Link2,
  Loader2,
  LogOut,
  PartyPopper,
  Phone,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  UtensilsCrossed,
  Video,
  X,
} from 'lucide-react';
import {
  AboutContent,
  CelebrationContent,
  ContactContent,
  DEFAULT_SITE_DATA,
  EditableFacility,
  EditableRoom,
  HeroContent,
  SectionsContent,
  useMediaUrl,
  useSiteData,
} from '../context/SiteDataContext';
import { GalleryCategory, GalleryItem } from '../data/homepage';
import { RESORT_INFO } from '../data/navigation';
import { FIREBASE_ADMIN_EMAIL } from '../firebase/config';
import {
  compressPhotoForSection,
  MediaSection,
} from '../firebase/storageService';
import { estimateDataUrlBytes, formatFileSize } from '../utils/mediaStorage';
import {
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  isYouTubeUrl,
} from '../utils/videoUrl';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type AdminTab =
  | 'hero'
  | 'about'
  | 'rooms'
  | 'celebration'
  | 'banquet_dining'
  | 'facilities'
  | 'gallery'
  | 'contact';

const TAB_ITEMS: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'hero', label: 'Home / Hero', icon: Home },
  { id: 'about', label: 'About Us', icon: Info },
  { id: 'rooms', label: 'Stay / Rooms', icon: BedDouble },
  { id: 'celebration', label: 'Celebration', icon: PartyPopper },
  { id: 'banquet_dining', label: 'Banquet & Dining', icon: UtensilsCrossed },
  { id: 'facilities', label: 'Facilities', icon: Sparkles },
  { id: 'gallery', label: 'Gallery & Videos', icon: Images },
  { id: 'contact', label: 'Contact', icon: Phone },
];

const GALLERY_UPLOAD_CATEGORIES: Exclude<GalleryCategory, 'ALL'>[] = [
  'GARDEN',
  'ROOMS',
  'WEDDINGS',
  'EVENTS',
  'DINING',
  'VIDEOS',
];

function isValidDirectMediaUrl(raw: string): boolean {
  const trimmed = raw.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('/src/assets/')
  );
}

const MediaPreview: React.FC<{
  refValue: string;
  type: 'image' | 'video';
  alt?: string;
  className?: string;
}> = ({ refValue, type, alt = 'Preview', className = 'w-full h-56 object-cover' }) => {
  const resolved = useMediaUrl(refValue);

  if (!refValue) {
    return (
      <div className="w-full h-44 bg-[#EFECE2] border border-dashed border-[#123D29]/25 rounded-[4px] flex items-center justify-center text-[14px] text-[#4A5B52]">
        No {type} selected
      </div>
    );
  }

  if (!resolved) {
    return (
      <div className="w-full h-44 bg-[#EFECE2] rounded-[4px] flex items-center justify-center gap-2 text-[14px] text-[#4A5B52]">
        <Loader2 className="w-5 h-5 animate-spin text-[#123D29]" />
        <span>Loading preview...</span>
      </div>
    );
  }

  if (type === 'video') {
    const ytEmbed = getYouTubeEmbedUrl(resolved, false);
    if (ytEmbed) {
      return (
        <div className={`overflow-hidden bg-[#0B1F15] rounded-[4px] ${className}`}>
          <iframe
            src={ytEmbed}
            title={alt}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
      );
    }
    return (
      <video
        src={resolved}
        controls
        playsInline
        preload="metadata"
        className={`rounded-[4px] bg-[#0B1F15] ${className}`}
      />
    );
  }

  return (
    <img
      src={resolved}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`rounded-[4px] bg-[#EFECE2] ${className}`}
    />
  );
};

interface MediaFieldProps {
  label: string;
  helperText?: string;
  type: 'image' | 'video';
  value: string;
  uploadKey: string;
  uploadingKey: string | null;
  section: MediaSection;
  isMultiPhotoDoc?: boolean;
  uploadButtonLabel: string;
  allowClear?: boolean;
  onChange: (nextUrl: string) => void;
  onUploadPhoto?: (
    file: File | undefined,
    key: string,
    section: MediaSection,
    isMultiPhotoDoc: boolean,
    onResult: (url: string) => void
  ) => Promise<void>;
  previewClassName?: string;
  alt?: string;
}

const MediaField: React.FC<MediaFieldProps> = ({
  label,
  helperText,
  type,
  value,
  uploadKey,
  uploadingKey,
  section,
  isMultiPhotoDoc = false,
  uploadButtonLabel,
  allowClear = false,
  onChange,
  onUploadPhoto,
  previewClassName = 'w-full h-56 sm:h-64 object-cover border border-[#123D29]/15',
  alt = label,
}) => {
  const isBusy = uploadingKey === uploadKey;
  return (
    <div className="pt-3 border-t border-[#123D29]/10 space-y-3">
      <div>
        <p className="block text-[14px] font-semibold text-[#123D29]">{label}</p>
        {helperText && (
          <p className="mt-0.5 text-[13px] text-[#4A5B52]">{helperText}</p>
        )}
      </div>

      <MediaPreview
        refValue={value}
        type={type}
        alt={alt}
        className={previewClassName}
      />

      {type === 'image' && onUploadPhoto && (
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-5 py-2.5 bg-[#F8F7F1] hover:bg-[#EAE6D8] border-2 border-[#123D29]/30 hover:border-[#123D29] text-[#123D29] text-[14.5px] font-semibold rounded-[4px] cursor-pointer transition-colors">
            {isBusy ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Upload className="w-5 h-5 text-[#7D6234]" />
            )}
            <span>{uploadButtonLabel}</span>
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                void onUploadPhoto(
                  file,
                  uploadKey,
                  section,
                  isMultiPhotoDoc,
                  onChange
                );
              }}
            />
          </label>

          {allowClear && value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="min-h-[50px] inline-flex items-center gap-2 px-4 py-2.5 border-2 border-[#7A2020]/30 text-[#7A2020] hover:bg-[#FDF2F2] text-[14px] font-semibold rounded-[4px] cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Remove Photo</span>
            </button>
          )}
        </div>
      )}

      {type === 'video' && allowClear && value && (
        <div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="min-h-[46px] inline-flex items-center gap-2 px-4 py-2 border-2 border-[#7A2020]/30 text-[#7A2020] hover:bg-[#FDF2F2] text-[14px] font-semibold rounded-[4px] cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Remove Video</span>
          </button>
        </div>
      )}

      <div className="flex items-center gap-2">
        <Link2 className="w-4 h-4 text-[#7D6234] shrink-0" />
        <input
          type="text"
          value={value.startsWith('data:image/') ? '' : value}
          placeholder={
            type === 'image'
              ? value.startsWith('data:image/')
                ? 'Compressed photo saved (click Upload above to replace, or paste https:// link)'
                : 'Or paste direct https:// photo link here'
              : 'Paste direct https:// video link (.mp4 / .webm)'
          }
          aria-label={`${label} direct URL`}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-h-[42px] px-3 py-2 text-[13.5px] bg-[#FFFFFF] border border-[#123D29]/20 focus:border-[#123D29] rounded-[4px] text-[#123D29] placeholder:text-[#7D8C84] focus:outline-none"
        />
      </div>
    </div>
  );
};

export const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const {
    siteData,
    firebaseUser,
    isFirebaseAdmin,
    hasLocalDataToMigrate,
    signInAdminWithGoogle,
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
  } = useSiteData();

  const [activeTab, setActiveTab] = useState<AdminTab>('hero');
  const [migrating, setMigrating] = useState(false);
  const [connectingGoogle, setConnectingGoogle] = useState(false);

  // Local editable drafts so every section saves explicitly with its Save button
  const [heroDraft, setHeroDraft] = useState<HeroContent>(siteData.hero);
  const [aboutDraft, setAboutDraft] = useState<AboutContent>(siteData.about);
  const [roomsDraft, setRoomsDraft] = useState<EditableRoom[]>(siteData.rooms);
  const [celebrationDraft, setCelebrationDraft] = useState<CelebrationContent>(
    siteData.celebrations
  );
  const [sectionsDraft, setSectionsDraft] = useState<SectionsContent>(
    siteData.sections
  );
  const [facilitiesDraft, setFacilitiesDraft] = useState<EditableFacility[]>(
    siteData.facilities
  );
  const [galleryDraft, setGalleryDraft] = useState<GalleryItem[]>(siteData.gallery);
  const [contactDraft, setContactDraft] = useState<ContactContent>(siteData.contact);

  // Gallery upload & direct URL helpers
  const [galleryUploadCategory, setGalleryUploadCategory] =
    useState<Exclude<GalleryCategory, 'ALL'>>('GARDEN');
  const [galleryUploadTitle, setGalleryUploadTitle] = useState('');
  const [galleryPhotoUrlInput, setGalleryPhotoUrlInput] = useState('');
  const [galleryVideoUrlInput, setGalleryVideoUrlInput] = useState('');
  const [galleryVideoTitleInput, setGalleryVideoTitleInput] = useState('');

  // Status & inline confirmations
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [uploadNote, setUploadNote] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);
  const [confirmDeleteRoomId, setConfirmDeleteRoomId] = useState<string | null>(null);
  const [confirmDeleteFacilityId, setConfirmDeleteFacilityId] = useState<string | null>(
    null
  );
  const [confirmDeleteGalleryId, setConfirmDeleteGalleryId] = useState<string | null>(
    null
  );
  const [confirmReset, setConfirmReset] = useState(false);

  const savedTimerRef = useRef<number | null>(null);
  const prevOpenRef = useRef<boolean>(false);

  // Sync drafts fresh when the Admin Panel opens
  useEffect(() => {
    const justOpened = isOpen && !prevOpenRef.current;
    prevOpenRef.current = isOpen;

    if (!isOpen) return;
    if (justOpened) {
      setHeroDraft(siteData.hero);
      setAboutDraft(siteData.about);
      setRoomsDraft(siteData.rooms);
      setCelebrationDraft(siteData.celebrations);
      setSectionsDraft(siteData.sections);
      setFacilitiesDraft(siteData.facilities);
      setGalleryDraft(siteData.gallery);
      setContactDraft(siteData.contact);
      setErrorMessage('');
      setUploadNote('');
      setConfirmDeleteRoomId(null);
      setConfirmDeleteFacilityId(null);
      setConfirmDeleteGalleryId(null);
      setConfirmReset(false);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, siteData]);

  useEffect(() => {
    return () => {
      if (savedTimerRef.current !== null) {
        window.clearTimeout(savedTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const showSavedMessage = (sectionLabel: string) => {
    setSavedBanner(`Saved Successfully — ${sectionLabel} updated on website!`);
    if (savedTimerRef.current !== null) {
      window.clearTimeout(savedTimerRef.current);
    }
    savedTimerRef.current = window.setTimeout(() => {
      setSavedBanner(null);
    }, 4500);
  };

  const handleConnectGoogle = async () => {
    setConnectingGoogle(true);
    setErrorMessage('');
    try {
      await signInAdminWithGoogle();
      setUploadNote(
        'Google Admin connected! Changes save directly to Firestore and show on every device.'
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not sign in with Google. Please try again.'
      );
    } finally {
      setConnectingGoogle(false);
    }
  };

  const handleMigrateLocalData = async () => {
    setMigrating(true);
    setErrorMessage('');
    try {
      await migrateLocalDataToFirestore((msg) => setUploadNote(msg));
      showSavedMessage('All Local Data Moved to Firestore');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Migration failed. Please try again.'
      );
      setUploadNote('');
    } finally {
      setMigrating(false);
    }
  };

  const handleImageUpload = async (
    file: File | undefined,
    key: string,
    section: MediaSection,
    isMultiPhotoDoc: boolean,
    onResult: (url: string) => void
  ) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please choose a valid photo file (JPG, PNG, or WebP).');
      return;
    }
    setErrorMessage('');
    setUploadingKey(key);
    setUploadNote(`Compressing ${file.name} (${formatFileSize(file.size)}) for Firestore...`);
    try {
      const compressedDataUrl = await compressPhotoForSection(
        file,
        section,
        isMultiPhotoDoc
      );
      const finalBytes = estimateDataUrlBytes(compressedDataUrl);
      onResult(compressedDataUrl);
      setUploadNote(
        `Photo ready! Compressed ${formatFileSize(file.size)} → ${formatFileSize(finalBytes)}. Click the big "Save" button to save directly in Firestore.`
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not compress this photo. Please try a smaller photo.'
      );
      setUploadNote('');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleGalleryMultiPhotoUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const list = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (list.length === 0) {
      setErrorMessage('Please choose valid photo files (JPG, PNG, or WebP).');
      return;
    }

    setErrorMessage('');
    setUploadingKey('gallery-image');
    setUploadNote(`Compressing ${list.length} photo${list.length > 1 ? 's' : ''} for Firestore...`);

    const added: GalleryItem[] = [];
    for (let i = 0; i < list.length; i += 1) {
      const file = list[i];
      try {
        setUploadNote(`Compressing photo ${i + 1} of ${list.length}...`);
        const compressedDataUrl = await compressPhotoForSection(file, 'gallery', false);
        const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
        added.push({
          id: `gal_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
          category:
            galleryUploadCategory === 'VIDEOS' ? 'GARDEN' : galleryUploadCategory,
          title: galleryUploadTitle.trim() || cleanName || 'Resort Photo',
          caption: 'Uploaded via Heritage Garden Resort Admin Panel.',
          type: 'image',
          image: compressedDataUrl,
          imageAlt: galleryUploadTitle.trim() || cleanName || 'Resort photograph',
          span: 'standard',
        });
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : `Could not compress ${file.name}.`
        );
      }
    }

    if (added.length > 0) {
      setGalleryDraft((prev) => [...added, ...prev]);
      setGalleryUploadTitle('');
      setUploadNote(
        `${added.length} photo${added.length > 1 ? 's' : ''} compressed and ready! Click "Save Gallery" to save directly to Firestore.`
      );
    } else {
      setUploadNote('');
    }
    setUploadingKey(null);
  };

  const handleAddGalleryPhotoByUrl = () => {
    const url = galleryPhotoUrlInput.trim();
    if (!isValidDirectMediaUrl(url)) {
      setErrorMessage('Please paste a valid https:// photo link.');
      return;
    }
    setErrorMessage('');
    const newItem: GalleryItem = {
      id: `gal_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      category: galleryUploadCategory === 'VIDEOS' ? 'GARDEN' : galleryUploadCategory,
      title: galleryUploadTitle.trim() || 'Resort Photo',
      caption: 'Added via Heritage Garden Resort Admin Panel.',
      type: 'image',
      image: url,
      imageAlt: galleryUploadTitle.trim() || 'Resort photograph',
      span: 'standard',
    };
    setGalleryDraft((prev) => [newItem, ...prev]);
    setGalleryPhotoUrlInput('');
    setGalleryUploadTitle('');
    setUploadNote('Photo added! Click "Save Gallery" to publish it live.');
  };

  const handleAddGalleryVideoByUrl = () => {
    const url = galleryVideoUrlInput.trim();
    if (!isValidDirectMediaUrl(url)) {
      setErrorMessage(
        'Please paste a valid YouTube link (youtube.com / youtu.be) or direct https:// video link (.mp4 / .webm).'
      );
      return;
    }
    setErrorMessage('');
    const autoThumb = isYouTubeUrl(url)
      ? getYouTubeThumbnailUrl(url)
      : null;
    const newItem: GalleryItem = {
      id: `vid_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      category: 'VIDEOS',
      title: galleryVideoTitleInput.trim() || 'Resort Video',
      caption: 'Resort video managed via Admin Panel.',
      type: 'video',
      image:
        autoThumb ||
        heroDraft.backgroundImage ||
        siteData.hero.backgroundImage,
      imageAlt: galleryVideoTitleInput.trim() || 'Resort video',
      videoUrl: url,
      span: 'wide',
    };
    setGalleryDraft((prev) => [newItem, ...prev]);
    setGalleryVideoUrlInput('');
    setGalleryVideoTitleInput('');
    setUploadNote(
      'Video added! You can change its thumbnail photo below, then click "Save Gallery" to publish live.'
    );
  };

  const handleSaveHero = async () => {
    setSaving(true);
    setErrorMessage('');
    try {
      await updateHero(heroDraft);
      await updateSections(sectionsDraft);
      setUploadNote('');
      showSavedMessage('Home / Hero & Slides');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not save Hero Section. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAbout = async () => {
    setSaving(true);
    setErrorMessage('');
    try {
      await updateAbout(aboutDraft);
      setUploadNote('');
      showSavedMessage('About Us');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not save About Us. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAddRoom = () => {
    const newRoom: EditableRoom = {
      id: `room_${Date.now()}`,
      name: 'New Room',
      subtitle: 'Resort Comfort',
      price: '',
      description: 'Comfortable accommodation surrounded by peaceful greenery.',
      fullDescription:
        'Comfortable accommodation at Heritage Garden Resort. Contact our desk for verified details and availability.',
      image: siteData.rooms[0]?.image || siteData.about.photo,
      imageAlt: 'New resort room photograph',
      imagePosition: 'object-center',
      presetTopic: 'room-stay',
      amenitiesNote: 'Verified amenity list provided on enquiry.',
      details: ['Contact our Dhanbad desk for confirmed specifications'],
    };
    setRoomsDraft((prev) => [...prev, newRoom]);
  };

  const handleUpdateRoomField = (
    roomId: string,
    field: keyof EditableRoom,
    value: string
  ) => {
    setRoomsDraft((prev) =>
      prev.map((r) => (r.id === roomId ? { ...r, [field]: value } : r))
    );
  };

  const handleDeleteRoom = (roomId: string) => {
    setRoomsDraft((prev) => prev.filter((r) => r.id !== roomId));
    setConfirmDeleteRoomId(null);
  };

  const handleSaveRooms = async () => {
    setSaving(true);
    setErrorMessage('');
    try {
      const normalized = roomsDraft.map((r) => ({
        ...r,
        name: r.name.trim() || 'Resort Room',
        fullDescription: r.fullDescription?.trim() || r.description,
      }));
      await updateRooms(normalized);
      setUploadNote('');
      showSavedMessage('Stay / Rooms');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not save Rooms. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCelebration = async () => {
    setSaving(true);
    setErrorMessage('');
    try {
      await updateCelebrations(celebrationDraft);
      await updateSections(sectionsDraft);
      setUploadNote('');
      showSavedMessage('Celebration & Weddings Background');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not save Celebration section. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSaveBanquetDining = async () => {
    setSaving(true);
    setErrorMessage('');
    try {
      await updateSections(sectionsDraft);
      setUploadNote('');
      showSavedMessage('Banquet & Dining');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not save Banquet & Dining. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAddFacility = () => {
    const newFacility: EditableFacility = {
      id: `fac_${Date.now()}`,
      title: 'New Facility',
      description: 'Thoughtful hospitality and serene spaces for every guest.',
      image: siteData.about.photo,
      imageAlt: 'Resort facility photograph',
      path: '/experiences/facilities',
    };
    setFacilitiesDraft((prev) => [...prev, newFacility]);
  };

  const handleSaveFacilities = async () => {
    setSaving(true);
    setErrorMessage('');
    try {
      await updateSections(sectionsDraft);
      await updateFacilities(facilitiesDraft);
      setUploadNote('');
      showSavedMessage('Facilities');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not save Facilities. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteGalleryItem = (item: GalleryItem) => {
    setGalleryDraft((prev) => prev.filter((g) => g.id !== item.id));
    setConfirmDeleteGalleryId(null);
  };

  const handleSaveGallery = async () => {
    setSaving(true);
    setErrorMessage('');
    try {
      await updateGallery(galleryDraft);
      setUploadNote('');
      showSavedMessage('Gallery & Videos');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not save Gallery. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSaveContact = async () => {
    setSaving(true);
    setErrorMessage('');
    try {
      await updateContact(contactDraft);
      setUploadNote('');
      showSavedMessage('Contact Details');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not save Contact Details. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    onClose();
  };

  const handleResetDefaults = async () => {
    setSaving(true);
    setErrorMessage('');
    try {
      await resetAllData();
      setHeroDraft(DEFAULT_SITE_DATA.hero);
      setAboutDraft(DEFAULT_SITE_DATA.about);
      setRoomsDraft(DEFAULT_SITE_DATA.rooms);
      setCelebrationDraft(DEFAULT_SITE_DATA.celebrations);
      setSectionsDraft(DEFAULT_SITE_DATA.sections);
      setFacilitiesDraft(DEFAULT_SITE_DATA.facilities);
      setGalleryDraft(DEFAULT_SITE_DATA.gallery);
      setContactDraft(DEFAULT_SITE_DATA.contact);
      setConfirmReset(false);
      showSavedMessage('Default Website Content Restored');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not restore default content. Please try again.'
      );
      setConfirmReset(false);
    } finally {
      setSaving(false);
    }
  };

  const cleanWaDigits =
    contactDraft.whatsappNumber.replace(/\D/g, '') ||
    contactDraft.phoneDisplay.replace(/\D/g, '');

  const galleryVideos = galleryDraft.filter((item) => item.type === 'video');
  const galleryPhotos = galleryDraft.filter((item) => item.type !== 'video');

  const labelClass = 'block text-[14px] font-semibold text-[#123D29] mb-2';
  const inputClass =
    'w-full min-h-[50px] px-4 py-2.5 text-[15.5px] bg-[#FFFFFF] border-2 border-[#123D29]/18 focus:border-[#123D29] rounded-[4px] text-[#123D29] placeholder:text-[#7D8C84] focus:outline-none transition-colors';
  const saveBtnClass =
    'w-full sm:w-auto min-w-[230px] h-[56px] inline-flex items-center justify-center gap-3 bg-[#123D29] hover:bg-[#1B5138] active:scale-[0.99] disabled:opacity-60 text-[#FFFFFF] border-2 border-[#B99A62]/80 rounded-[4px] px-7 text-[16.5px] font-semibold cursor-pointer shadow-[0_8px_20px_-8px_rgba(18,61,41,0.45)] transition-all';

  return (
    <div
      className="fixed inset-0 z-[115] bg-[#F4F2EA] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Heritage Garden Resort Admin Panel"
    >
      {/* Top Bar */}
      <header className="bg-[#123D29] text-[#FFFFFF] border-b-2 border-[#B99A62] shrink-0">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-[#F8F7F1] p-1 shrink-0 flex items-center justify-center">
              <img
                src={RESORT_INFO.logoSrc}
                alt={RESORT_INFO.brandName}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-[20px] sm:text-[22px] leading-[1.15] truncate">
                Admin Panel
              </h1>
              <p className="text-[12px] text-[#E6D5B3] truncate">
                Heritage Garden Resort — Photos save directly to Firestore
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 bg-[#1B5138] hover:bg-[#236345] border border-[#B99A62]/60 text-[#FFFFFF] text-[14px] font-semibold rounded-[4px] cursor-pointer transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-[#E6D5B3]" />
              <span>View Website</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 bg-[#7A2020] hover:bg-[#932828] border border-[#FFFFFF]/20 text-[#FFFFFF] text-[14px] font-semibold rounded-[4px] cursor-pointer transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* 8 Clear Tabs */}
        <nav
          aria-label="Admin sections"
          className="bg-[#0E2F20] border-t border-[#FFFFFF]/10 overflow-x-auto"
        >
          <div className="max-w-[1320px] mx-auto px-3 sm:px-6 flex items-center gap-1.5 py-2">
            {TAB_ITEMS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setErrorMessage('');
                    setUploadNote('');
                  }}
                  className={`shrink-0 inline-flex items-center gap-2 min-h-[46px] px-3.5 sm:px-4 rounded-[4px] text-[14px] font-semibold cursor-pointer transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#F8F7F1] text-[#123D29] shadow-sm'
                      : 'text-[#EAE5D8] hover:bg-[#183F2C] hover:text-[#FFFFFF]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#7D6234]' : 'text-[#E6D5B3]'
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-20">
          {/* Cloud Sync / Google Admin Connection Banner */}
          {!isFirebaseAdmin ? (
            <div className="bg-[#FFF9EC] border-2 border-[#B99A62] rounded-[6px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-[#7D6234] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-[17px] font-semibold text-[#123D29]">
                    Connect Google Account to Save to Firestore
                  </h2>
                  <p className="mt-1 text-[14px] text-[#4A5B52]">
                    Sign in once with owner account ({FIREBASE_ADMIN_EMAIL}) so your compressed photos and text save to Firestore and sync to every phone and computer.
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={connectingGoogle}
                onClick={() => void handleConnectGoogle()}
                className="shrink-0 min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] text-[15px] font-semibold rounded-[4px] cursor-pointer transition-colors"
              >
                {connectingGoogle ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Cloud className="w-5 h-5 text-[#E6D5B3]" />
                )}
                <span>Connect Google Account</span>
              </button>
            </div>
          ) : (
            <div className="bg-[#ECFDF3] border border-[#14532D]/30 rounded-[6px] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[14px] text-[#14532D]">
              <span className="inline-flex items-center gap-2 font-semibold">
                <Cloud className="w-4 h-4 text-[#14532D]" />
                <span>
                  Firestore Connected ({firebaseUser?.email}) — Photos save directly inside Firestore
                </span>
              </span>
            </div>
          )}

          {/* One-Click Migration from Previous Local Browser Data */}
          {isFirebaseAdmin && hasLocalDataToMigrate && (
            <div className="bg-[#FDFCF8] border-2 border-[#123D29] rounded-[6px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div>
                <h2 className="text-[17px] font-semibold text-[#123D29]">
                  Move Previous Browser Data to Firestore
                </h2>
                <p className="mt-1 text-[14px] text-[#4A5B52]">
                  We found edits saved earlier in this browser. Click once to compress and move everything directly into Firestore.
                </p>
              </div>
              <button
                type="button"
                disabled={migrating}
                onClick={() => void handleMigrateLocalData()}
                className="shrink-0 min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] text-[15px] font-semibold rounded-[4px] cursor-pointer"
              >
                {migrating ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Upload className="w-5 h-5 text-[#E6D5B3]" />
                )}
                <span>Move to Firestore Now</span>
              </button>
            </div>
          )}

          {/* Saved Successfully Banner */}
          {savedBanner && (
            <div
              role="status"
              className="sticky top-2 z-30 flex items-center justify-between gap-3 px-5 py-4 bg-[#14532D] text-[#FFFFFF] border-2 border-[#82B51B] rounded-[4px] shadow-lg"
            >
              <div className="flex items-center gap-3 text-[16px] font-semibold">
                <CheckCircle2 className="w-6 h-6 text-[#A3E635] shrink-0" />
                <span>{savedBanner}</span>
              </div>
              <button
                type="button"
                onClick={() => setSavedBanner(null)}
                aria-label="Dismiss saved message"
                className="p-1 hover:bg-[#FFFFFF]/10 rounded-[3px] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Error Banner */}
          {errorMessage && (
            <div
              role="alert"
              className="flex items-start justify-between gap-3 px-5 py-4 bg-[#FDF2F2] text-[#7A2020] border-2 border-[#7A2020]/30 rounded-[4px] text-[14.5px] font-medium"
            >
              <span>{errorMessage}</span>
              <button
                type="button"
                onClick={() => setErrorMessage('')}
                aria-label="Dismiss error"
                className="p-1 hover:bg-[#7A2020]/10 rounded-[3px] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Upload Progress / Hint Note */}
          {uploadNote && (
            <div className="flex items-center gap-2.5 px-4 py-3 bg-[#FFFDF5] border border-[#B99A62]/60 text-[#123D29] rounded-[4px] text-[14.5px] font-medium">
              {uploadingKey ? (
                <Loader2 className="w-5 h-5 animate-spin text-[#7D6234] shrink-0" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-[#14532D] shrink-0" />
              )}
              <span>{uploadNote}</span>
            </div>
          )}

          {/* 1. HOME / HERO SECTION */}
          {activeTab === 'hero' && (
            <section className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-8 space-y-6 shadow-sm">
              <div>
                <h2 className="font-display text-[26px] text-[#123D29]">
                  Home / Hero Section &amp; Background Slides
                </h2>
                <p className="mt-1 text-[14.5px] text-[#4A5B52]">
                  Change the main headline and all 3 rotating Hero photos. Uploaded photos are automatically compressed and saved directly in Firestore.
                </p>
              </div>

              <div>
                <label htmlFor="hero-small-label" className={labelClass}>
                  Small Text Above Heading
                </label>
                <input
                  id="hero-small-label"
                  type="text"
                  value={heroDraft.smallLabel}
                  onChange={(e) =>
                    setHeroDraft((prev) => ({ ...prev, smallLabel: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hero-heading-1" className={labelClass}>
                    Main Heading (Line 1)
                  </label>
                  <input
                    id="hero-heading-1"
                    type="text"
                    value={heroDraft.headingLine1}
                    onChange={(e) =>
                      setHeroDraft((prev) => ({ ...prev, headingLine1: e.target.value }))
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="hero-heading-2" className={labelClass}>
                    Main Heading (Line 2)
                  </label>
                  <input
                    id="hero-heading-2"
                    type="text"
                    value={heroDraft.headingLine2}
                    onChange={(e) =>
                      setHeroDraft((prev) => ({ ...prev, headingLine2: e.target.value }))
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="hero-supporting" className={labelClass}>
                  Supporting Text
                </label>
                <textarea
                  id="hero-supporting"
                  rows={3}
                  value={heroDraft.supportingText}
                  onChange={(e) =>
                    setHeroDraft((prev) => ({ ...prev, supportingText: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>

              <MediaField
                label="Hero Photo — Slide 1 (Main First Photo)"
                helperText="Compressed automatically and stored directly in Firestore."
                type="image"
                value={heroDraft.backgroundImage}
                uploadKey="hero-image-1"
                uploadingKey={uploadingKey}
                section="hero"
                uploadButtonLabel="Upload Hero Photo 1"
                onChange={(url) =>
                  setHeroDraft((prev) => ({ ...prev, backgroundImage: url }))
                }
                onUploadPhoto={handleImageUpload}
              />

              <MediaField
                label="Hero Photo — Slide 2"
                type="image"
                value={sectionsDraft.heroSlide2}
                uploadKey="hero-image-2"
                uploadingKey={uploadingKey}
                section="hero"
                isMultiPhotoDoc
                uploadButtonLabel="Upload Hero Photo 2"
                onChange={(url) =>
                  setSectionsDraft((prev) => ({ ...prev, heroSlide2: url }))
                }
                onUploadPhoto={handleImageUpload}
              />

              <MediaField
                label="Hero Photo — Slide 3"
                type="image"
                value={sectionsDraft.heroSlide3}
                uploadKey="hero-image-3"
                uploadingKey={uploadingKey}
                section="hero"
                isMultiPhotoDoc
                uploadButtonLabel="Upload Hero Photo 3"
                onChange={(url) =>
                  setSectionsDraft((prev) => ({ ...prev, heroSlide3: url }))
                }
                onUploadPhoto={handleImageUpload}
              />

              <MediaField
                label="Hero Background Video (Optional Link)"
                helperText="Paste a direct https:// MP4/WebM video link to auto-play behind the main heading."
                type="video"
                value={heroDraft.backgroundVideo}
                uploadKey="hero-video"
                uploadingKey={uploadingKey}
                section="hero"
                uploadButtonLabel=""
                allowClear
                onChange={(url) =>
                  setHeroDraft((prev) => ({ ...prev, backgroundVideo: url }))
                }
              />

              <div className="pt-4 border-t border-[#123D29]/12">
                <button
                  type="button"
                  disabled={saving || Boolean(uploadingKey)}
                  onClick={() => void handleSaveHero()}
                  className={saveBtnClass}
                >
                  {saving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 text-[#E6D5B3]" />
                  )}
                  <span>Save Hero Section</span>
                </button>
              </div>
            </section>
          )}

          {/* 2. ABOUT US */}
          {activeTab === 'about' && (
            <section className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-8 space-y-6 shadow-sm">
              <div>
                <h2 className="font-display text-[26px] text-[#123D29]">
                  About Us Section
                </h2>
                <p className="mt-1 text-[14.5px] text-[#4A5B52]">
                  Update the About Us heading, paragraph text, and main photo (saved directly in Firestore).
                </p>
              </div>

              <div>
                <label htmlFor="about-heading" className={labelClass}>
                  Heading
                </label>
                <input
                  id="about-heading"
                  type="text"
                  value={aboutDraft.heading}
                  onChange={(e) =>
                    setAboutDraft((prev) => ({ ...prev, heading: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="about-paragraph" className={labelClass}>
                  Paragraph Text
                </label>
                <textarea
                  id="about-paragraph"
                  rows={5}
                  value={aboutDraft.paragraph}
                  onChange={(e) =>
                    setAboutDraft((prev) => ({ ...prev, paragraph: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>

              <MediaField
                label="About Us Photo"
                type="image"
                value={aboutDraft.photo}
                uploadKey="about-photo"
                uploadingKey={uploadingKey}
                section="about"
                uploadButtonLabel="Upload About Photo"
                onChange={(url) =>
                  setAboutDraft((prev) => ({ ...prev, photo: url }))
                }
                onUploadPhoto={handleImageUpload}
              />

              <div className="pt-4 border-t border-[#123D29]/12">
                <button
                  type="button"
                  disabled={saving || Boolean(uploadingKey)}
                  onClick={() => void handleSaveAbout()}
                  className={saveBtnClass}
                >
                  {saving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 text-[#E6D5B3]" />
                  )}
                  <span>Save About Us</span>
                </button>
              </div>
            </section>
          )}

          {/* 3. STAY / ROOMS */}
          {activeTab === 'rooms' && (
            <section className="space-y-6">
              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                <div>
                  <h2 className="font-display text-[26px] text-[#123D29]">
                    Stay / Rooms
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[#4A5B52]">
                    Add a new room, edit name, price, description, photo, or delete a room.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddRoom}
                  className="shrink-0 min-h-[50px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] text-[15px] font-semibold rounded-[4px] cursor-pointer transition-colors"
                >
                  <Plus className="w-5 h-5 text-[#E6D5B3]" />
                  <span>Add New Room</span>
                </button>
              </div>

              <div className="space-y-5">
                {roomsDraft.map((room, index) => (
                  <div
                    key={room.id}
                    className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-7 space-y-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#123D29]/10">
                      <h3 className="font-display text-[22px] text-[#123D29]">
                        Room {index + 1}: {room.name || 'Untitled'}
                      </h3>

                      {confirmDeleteRoomId === room.id ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleDeleteRoom(room.id)}
                            className="min-h-[42px] px-4 py-2 bg-[#7A2020] hover:bg-[#932828] text-[#FFFFFF] text-[14px] font-semibold rounded-[4px] cursor-pointer"
                          >
                            Yes, Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteRoomId(null)}
                            className="min-h-[42px] px-4 py-2 border border-[#123D29]/25 text-[#123D29] text-[14px] font-medium rounded-[4px] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteRoomId(room.id)}
                          className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 border border-[#7A2020]/30 text-[#7A2020] hover:bg-[#FDF2F2] text-[14px] font-semibold rounded-[4px] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Delete Room</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor={`room-name-${room.id}`}
                          className={labelClass}
                        >
                          Room Name
                        </label>
                        <input
                          id={`room-name-${room.id}`}
                          type="text"
                          value={room.name}
                          onChange={(e) =>
                            handleUpdateRoomField(room.id, 'name', e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`room-price-${room.id}`}
                          className={labelClass}
                        >
                          Price (e.g. ₹3,500 / night)
                        </label>
                        <input
                          id={`room-price-${room.id}`}
                          type="text"
                          value={room.price}
                          placeholder="Enter price or leave blank"
                          onChange={(e) =>
                            handleUpdateRoomField(room.id, 'price', e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={`room-subtitle-${room.id}`}
                        className={labelClass}
                      >
                        Short Tagline
                      </label>
                      <input
                        id={`room-subtitle-${room.id}`}
                        type="text"
                        value={room.subtitle}
                        onChange={(e) =>
                          handleUpdateRoomField(room.id, 'subtitle', e.target.value)
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`room-desc-${room.id}`}
                        className={labelClass}
                      >
                        Room Description
                      </label>
                      <textarea
                        id={`room-desc-${room.id}`}
                        rows={3}
                        value={room.description}
                        onChange={(e) =>
                          handleUpdateRoomField(room.id, 'description', e.target.value)
                        }
                        className={inputClass}
                      />
                    </div>

                    <MediaField
                      label="Room Photo"
                      type="image"
                      value={room.image}
                      uploadKey={`room-${room.id}`}
                      uploadingKey={uploadingKey}
                      section="rooms"
                      uploadButtonLabel="Upload Room Photo"
                      onChange={(url) =>
                        handleUpdateRoomField(room.id, 'image', url)
                      }
                      onUploadPhoto={handleImageUpload}
                      alt={room.name}
                    />
                  </div>
                ))}

                {roomsDraft.length === 0 && (
                  <div className="bg-[#FDFCF8] border border-dashed border-[#123D29]/25 rounded-[6px] p-10 text-center text-[15px] text-[#4A5B52]">
                    No rooms yet. Click &ldquo;Add New Room&rdquo; above to add one.
                  </div>
                )}
              </div>

              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-6 shadow-sm">
                <button
                  type="button"
                  disabled={saving || Boolean(uploadingKey)}
                  onClick={() => void handleSaveRooms()}
                  className={saveBtnClass}
                >
                  {saving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 text-[#E6D5B3]" />
                  )}
                  <span>Save Rooms</span>
                </button>
              </div>
            </section>
          )}

          {/* 4. CELEBRATION (WEDDING / BIRTHDAY / PARTY + BACKGROUND) */}
          {activeTab === 'celebration' && (
            <section className="space-y-6">
              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-8 space-y-5 shadow-sm">
                <div>
                  <h2 className="font-display text-[26px] text-[#123D29]">
                    Celebration &amp; Weddings Section
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[#4A5B52]">
                    Edit the Celebration heading, full-width background photo, and cards for Wedding, Birthday, and Party.
                  </p>
                </div>

                <div>
                  <label htmlFor="cel-heading" className={labelClass}>
                    Main Heading
                  </label>
                  <input
                    id="cel-heading"
                    type="text"
                    value={celebrationDraft.heading}
                    onChange={(e) =>
                      setCelebrationDraft((prev) => ({
                        ...prev,
                        heading: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="cel-desc" className={labelClass}>
                    Main Description
                  </label>
                  <textarea
                    id="cel-desc"
                    rows={3}
                    value={celebrationDraft.description}
                    onChange={(e) =>
                      setCelebrationDraft((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <MediaField
                  label="Celebrations Full-Width Background Photo"
                  helperText="Displayed behind the large Destination Weddings & Celebrations banner."
                  type="image"
                  value={sectionsDraft.weddingsBackground}
                  uploadKey="weddings-bg"
                  uploadingKey={uploadingKey}
                  section="celebrations"
                  isMultiPhotoDoc
                  uploadButtonLabel="Upload Background Photo"
                  onChange={(url) =>
                    setSectionsDraft((prev) => ({ ...prev, weddingsBackground: url }))
                  }
                  onUploadPhoto={handleImageUpload}
                />
              </div>

              <div className="grid grid-cols-1 gap-5">
                {celebrationDraft.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-7 space-y-4 shadow-sm"
                  >
                    <h3 className="font-display text-[23px] text-[#123D29] border-b border-[#123D29]/10 pb-2.5">
                      {item.title}
                    </h3>

                    <div>
                      <label
                        htmlFor={`cel-item-title-${item.id}`}
                        className={labelClass}
                      >
                        Title
                      </label>
                      <input
                        id={`cel-item-title-${item.id}`}
                        type="text"
                        value={item.title}
                        onChange={(e) =>
                          setCelebrationDraft((prev) => ({
                            ...prev,
                            items: prev.items.map((c) =>
                              c.id === item.id ? { ...c, title: e.target.value } : c
                            ),
                          }))
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`cel-item-desc-${item.id}`}
                        className={labelClass}
                      >
                        Text
                      </label>
                      <textarea
                        id={`cel-item-desc-${item.id}`}
                        rows={3}
                        value={item.description}
                        onChange={(e) =>
                          setCelebrationDraft((prev) => ({
                            ...prev,
                            items: prev.items.map((c) =>
                              c.id === item.id
                                ? { ...c, description: e.target.value }
                                : c
                            ),
                          }))
                        }
                        className={inputClass}
                      />
                    </div>

                    <MediaField
                      label={`${item.title} Photo`}
                      type="image"
                      value={item.image}
                      uploadKey={`cel-${item.id}`}
                      uploadingKey={uploadingKey}
                      section="celebrations"
                      uploadButtonLabel={`Upload ${item.title} Photo`}
                      onChange={(url) =>
                        setCelebrationDraft((prev) => ({
                          ...prev,
                          items: prev.items.map((c) =>
                            c.id === item.id ? { ...c, image: url } : c
                          ),
                        }))
                      }
                      onUploadPhoto={handleImageUpload}
                      alt={item.title}
                    />
                  </div>
                ))}
              </div>

              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-6 shadow-sm">
                <button
                  type="button"
                  disabled={saving || Boolean(uploadingKey)}
                  onClick={() => void handleSaveCelebration()}
                  className={saveBtnClass}
                >
                  {saving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 text-[#E6D5B3]" />
                  )}
                  <span>Save Celebration</span>
                </button>
              </div>
            </section>
          )}

          {/* 5. BANQUET & DINING */}
          {activeTab === 'banquet_dining' && (
            <section className="space-y-6">
              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-8 space-y-5 shadow-sm">
                <div>
                  <h2 className="font-display text-[26px] text-[#123D29]">
                    Banquet Hall Section
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[#4A5B52]">
                    Change the Banquet &amp; Events heading, description, and photo shown on the homepage.
                  </p>
                </div>

                <div>
                  <label htmlFor="banquet-heading" className={labelClass}>
                    Banquet Heading
                  </label>
                  <input
                    id="banquet-heading"
                    type="text"
                    value={sectionsDraft.banquetHeading}
                    onChange={(e) =>
                      setSectionsDraft((prev) => ({
                        ...prev,
                        banquetHeading: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="banquet-desc" className={labelClass}>
                    Banquet Description
                  </label>
                  <textarea
                    id="banquet-desc"
                    rows={3}
                    value={sectionsDraft.banquetDescription}
                    onChange={(e) =>
                      setSectionsDraft((prev) => ({
                        ...prev,
                        banquetDescription: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <MediaField
                  label="Banquet Hall Photo"
                  type="image"
                  value={sectionsDraft.banquetPhoto}
                  uploadKey="banquet-photo"
                  uploadingKey={uploadingKey}
                  section="celebrations"
                  isMultiPhotoDoc
                  uploadButtonLabel="Upload Banquet Photo"
                  onChange={(url) =>
                    setSectionsDraft((prev) => ({ ...prev, banquetPhoto: url }))
                  }
                  onUploadPhoto={handleImageUpload}
                />
              </div>

              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-8 space-y-5 shadow-sm">
                <div>
                  <h2 className="font-display text-[26px] text-[#123D29]">
                    Dining Section
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[#4A5B52]">
                    Change the Dining heading, description, and photo shown on the homepage.
                  </p>
                </div>

                <div>
                  <label htmlFor="dining-heading" className={labelClass}>
                    Dining Heading
                  </label>
                  <input
                    id="dining-heading"
                    type="text"
                    value={sectionsDraft.diningHeading}
                    onChange={(e) =>
                      setSectionsDraft((prev) => ({
                        ...prev,
                        diningHeading: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="dining-desc" className={labelClass}>
                    Dining Description
                  </label>
                  <textarea
                    id="dining-desc"
                    rows={3}
                    value={sectionsDraft.diningDescription}
                    onChange={(e) =>
                      setSectionsDraft((prev) => ({
                        ...prev,
                        diningDescription: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <MediaField
                  label="Dining Photo"
                  type="image"
                  value={sectionsDraft.diningPhoto}
                  uploadKey="dining-photo"
                  uploadingKey={uploadingKey}
                  section="celebrations"
                  isMultiPhotoDoc
                  uploadButtonLabel="Upload Dining Photo"
                  onChange={(url) =>
                    setSectionsDraft((prev) => ({ ...prev, diningPhoto: url }))
                  }
                  onUploadPhoto={handleImageUpload}
                />
              </div>

              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-6 shadow-sm">
                <button
                  type="button"
                  disabled={saving || Boolean(uploadingKey)}
                  onClick={() => void handleSaveBanquetDining()}
                  className={saveBtnClass}
                >
                  {saving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 text-[#E6D5B3]" />
                  )}
                  <span>Save Banquet &amp; Dining</span>
                </button>
              </div>
            </section>
          )}

          {/* 6. FACILITIES */}
          {activeTab === 'facilities' && (
            <section className="space-y-6">
              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-7 space-y-5 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-[26px] text-[#123D29]">
                      Resort Facilities
                    </h2>
                    <p className="mt-1 text-[14.5px] text-[#4A5B52]">
                      Edit every facility card photo and description, or add/remove cards.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddFacility}
                    className="shrink-0 min-h-[50px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] text-[15px] font-semibold rounded-[4px] cursor-pointer"
                  >
                    <Plus className="w-5 h-5 text-[#E6D5B3]" />
                    <span>Add Facility</span>
                  </button>
                </div>

                <div>
                  <label htmlFor="fac-section-heading" className={labelClass}>
                    Section Heading
                  </label>
                  <input
                    id="fac-section-heading"
                    type="text"
                    value={sectionsDraft.facilitiesHeading}
                    onChange={(e) =>
                      setSectionsDraft((prev) => ({
                        ...prev,
                        facilitiesHeading: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-5">
                {facilitiesDraft.map((fac, idx) => (
                  <div
                    key={fac.id}
                    className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-7 space-y-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#123D29]/10">
                      <h3 className="font-display text-[22px] text-[#123D29]">
                        Facility {idx + 1}: {fac.title || 'Untitled'}
                      </h3>
                      {confirmDeleteFacilityId === fac.id ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setFacilitiesDraft((prev) =>
                                prev.filter((item) => item.id !== fac.id)
                              );
                              setConfirmDeleteFacilityId(null);
                            }}
                            className="min-h-[42px] px-4 py-2 bg-[#7A2020] text-[#FFFFFF] text-[14px] font-semibold rounded-[4px] cursor-pointer"
                          >
                            Yes, Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteFacilityId(null)}
                            className="min-h-[42px] px-4 py-2 border border-[#123D29]/25 text-[#123D29] text-[14px] rounded-[4px] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteFacilityId(fac.id)}
                          className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 border border-[#7A2020]/30 text-[#7A2020] hover:bg-[#FDF2F2] text-[14px] font-semibold rounded-[4px] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Delete</span>
                        </button>
                      )}
                    </div>

                    <div>
                      <label htmlFor={`fac-title-${fac.id}`} className={labelClass}>
                        Facility Title
                      </label>
                      <input
                        id={`fac-title-${fac.id}`}
                        type="text"
                        value={fac.title}
                        onChange={(e) =>
                          setFacilitiesDraft((prev) =>
                            prev.map((item) =>
                              item.id === fac.id
                                ? { ...item, title: e.target.value }
                                : item
                            )
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor={`fac-desc-${fac.id}`} className={labelClass}>
                        Description
                      </label>
                      <textarea
                        id={`fac-desc-${fac.id}`}
                        rows={2}
                        value={fac.description}
                        onChange={(e) =>
                          setFacilitiesDraft((prev) =>
                            prev.map((item) =>
                              item.id === fac.id
                                ? { ...item, description: e.target.value }
                                : item
                            )
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                    <MediaField
                      label="Facility Photo"
                      type="image"
                      value={fac.image}
                      uploadKey={`fac-${fac.id}`}
                      uploadingKey={uploadingKey}
                      section="gallery"
                      uploadButtonLabel="Upload Facility Photo"
                      onChange={(url) =>
                        setFacilitiesDraft((prev) =>
                          prev.map((item) =>
                            item.id === fac.id ? { ...item, image: url } : item
                          )
                        )
                      }
                      onUploadPhoto={handleImageUpload}
                      alt={fac.title}
                    />
                  </div>
                ))}
              </div>

              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-6 shadow-sm">
                <button
                  type="button"
                  disabled={saving || Boolean(uploadingKey)}
                  onClick={() => void handleSaveFacilities()}
                  className={saveBtnClass}
                >
                  {saving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 text-[#E6D5B3]" />
                  )}
                  <span>Save Facilities</span>
                </button>
              </div>
            </section>
          )}

          {/* 7. GALLERY & VIDEOS */}
          {activeTab === 'gallery' && (
            <section className="space-y-6">
              {/* Top Quick Save Bar */}
              <div className="bg-[#123D29] text-[#FFFFFF] rounded-[6px] px-5 py-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
                <div>
                  <h2 className="font-display text-[22px] leading-tight">
                    Gallery &amp; Resort Videos
                  </h2>
                  <p className="text-[13px] text-[#E6D5B3] mt-0.5">
                    {galleryPhotos.length} photo{galleryPhotos.length === 1 ? '' : 's'} (saved in Firestore) · {galleryVideos.length} video{galleryVideos.length === 1 ? '' : 's'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={saving || Boolean(uploadingKey)}
                  onClick={() => void handleSaveGallery()}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#B99A62] hover:bg-[#C9AD75] text-[#123D29] text-[15px] font-bold rounded-[4px] cursor-pointer transition-colors disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  <span>Save Gallery</span>
                </button>
              </div>

              {/* Add Photos Card */}
              <div className="bg-[#FDFCF8] border-2 border-[#123D29]/20 rounded-[6px] p-5 sm:p-7 space-y-4 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <Images className="w-6 h-6 text-[#7D6234]" />
                  <div>
                    <h3 className="font-display text-[23px] text-[#123D29]">
                      Add Gallery Photos (Saved Directly in Firestore)
                    </h3>
                    <p className="text-[13.5px] text-[#4A5B52]">
                      Choose a category and upload one or multiple photos. Every photo is automatically compressed to a small size before saving.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="gal-upload-cat" className={labelClass}>
                      Category
                    </label>
                    <select
                      id="gal-upload-cat"
                      value={galleryUploadCategory}
                      onChange={(e) =>
                        setGalleryUploadCategory(
                          e.target.value as Exclude<GalleryCategory, 'ALL'>
                        )
                      }
                      className={inputClass}
                    >
                      {GALLERY_UPLOAD_CATEGORIES.filter((c) => c !== 'VIDEOS').map(
                        (cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="gal-upload-title" className={labelClass}>
                      Optional Photo Title
                    </label>
                    <input
                      id="gal-upload-title"
                      type="text"
                      value={galleryUploadTitle}
                      placeholder="e.g. Evening Lawn View"
                      onChange={(e) => setGalleryUploadTitle(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 py-3 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] text-[15.5px] font-semibold rounded-[4px] cursor-pointer shadow-sm transition-colors">
                    {uploadingKey === 'gallery-image' ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Plus className="w-5 h-5 text-[#E6D5B3]" />
                    )}
                    <span>Add New Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="sr-only"
                      onChange={(e) => {
                        void handleGalleryMultiPhotoUpload(e.target.files);
                        e.target.value = '';
                      }}
                    />
                  </label>
                  <span className="text-[13px] text-[#4A5B52]">
                    Choose 1 or more photos from your phone or computer (auto-compressed &amp; saved in Firestore).
                  </span>
                </div>

                <div className="pt-2 border-t border-[#123D29]/10 flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={galleryPhotoUrlInput}
                    placeholder="Or paste direct https:// photo link"
                    aria-label="Direct photo URL"
                    onChange={(e) => setGalleryPhotoUrlInput(e.target.value)}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={handleAddGalleryPhotoByUrl}
                    className="shrink-0 min-h-[50px] px-5 py-2.5 bg-[#F8F7F1] hover:bg-[#EAE6D8] border-2 border-[#123D29]/30 text-[#123D29] text-[14.5px] font-semibold rounded-[4px] cursor-pointer"
                  >
                    + Add Photo Link
                  </button>
                </div>
              </div>

              {/* Add Videos Card (YouTube or direct .mp4/.webm link) */}
              <div className="bg-[#FDFCF8] border border-[#B99A62]/60 rounded-[6px] p-5 sm:p-7 space-y-4 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <Video className="w-6 h-6 text-[#7D6234]" />
                  <div>
                    <h3 className="font-display text-[23px] text-[#123D29]">
                      Add Resort Video (YouTube or Direct Link)
                    </h3>
                    <p className="text-[13.5px] text-[#4A5B52]">
                      Paste any normal <strong>YouTube link</strong> (youtube.com / youtu.be / Shorts) OR a direct <code className="font-mono">https://</code> .mp4 / .webm link. You can upload your own thumbnail photo for every video below.
                    </p>
                  </div>
                </div>

                <div>
                  <label htmlFor="gal-video-title" className={labelClass}>
                    Video Title
                  </label>
                  <input
                    id="gal-video-title"
                    type="text"
                    value={galleryVideoTitleInput}
                    placeholder="e.g. Resort Walkthrough & Lawn View"
                    onChange={(e) => setGalleryVideoTitleInput(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={galleryVideoUrlInput}
                    placeholder="Paste YouTube link or direct .mp4 / .webm link"
                    aria-label="YouTube or direct video URL"
                    onChange={(e) => setGalleryVideoUrlInput(e.target.value)}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={handleAddGalleryVideoByUrl}
                    className="shrink-0 min-h-[50px] px-5 py-2.5 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] text-[14.5px] font-semibold rounded-[4px] cursor-pointer"
                  >
                    + Add Video
                  </button>
                </div>
              </div>

              {/* Separate Videos List */}
              <div className="space-y-4">
                <h3 className="font-display text-[22px] text-[#123D29]">
                  Resort Videos ({galleryVideos.length})
                </h3>

                {galleryVideos.length === 0 ? (
                  <div className="bg-[#FDFCF8] border border-dashed border-[#123D29]/25 rounded-[6px] p-8 text-center text-[14.5px] text-[#4A5B52]">
                    No videos added yet. Paste a YouTube link or direct video link above.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {galleryVideos.map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] overflow-hidden shadow-sm flex flex-col"
                      >
                        {/* Thumbnail preview shown on the video card */}
                        <div className="relative bg-[#0B1F15]">
                          <MediaPreview
                            refValue={item.image}
                            type="image"
                            alt={`${item.title} thumbnail`}
                            className="w-full h-52 object-cover rounded-none"
                          />
                          <span className="absolute top-2 left-2 px-2.5 py-1 bg-[#123D29]/90 text-[#E6D5B3] text-[11px] font-semibold uppercase tracking-[0.08em] rounded-[2px]">
                            {isYouTubeUrl(item.videoUrl) ? 'YouTube Video' : 'Video Thumbnail'}
                          </span>
                        </div>

                        <div className="p-4 space-y-3 flex-1 flex flex-col">
                          {/* Upload / Change Thumbnail Photo Button */}
                          <label className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#F8F7F1] hover:bg-[#EAE6D8] border-2 border-[#123D29]/30 hover:border-[#123D29] text-[#123D29] text-[14px] font-semibold rounded-[4px] cursor-pointer transition-colors">
                            {uploadingKey === `gal-thumb-${item.id}` ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Upload className="w-4 h-4 text-[#7D6234]" />
                            )}
                            <span>Upload / Change Thumbnail Photo</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                void handleImageUpload(
                                  file,
                                  `gal-thumb-${item.id}`,
                                  'gallery',
                                  false,
                                  (url) =>
                                    setGalleryDraft((prev) =>
                                      prev.map((g) =>
                                        g.id === item.id
                                          ? { ...g, image: url }
                                          : g
                                      )
                                    )
                                );
                              }}
                            />
                          </label>

                          <input
                            type="text"
                            value={item.title}
                            aria-label="Video title"
                            onChange={(e) =>
                              setGalleryDraft((prev) =>
                                prev.map((g) =>
                                  g.id === item.id ? { ...g, title: e.target.value } : g
                                )
                              )
                            }
                            className="w-full min-h-[42px] px-3 py-2 text-[14.5px] font-medium bg-[#FFFFFF] border border-[#123D29]/20 rounded-[4px] text-[#123D29]"
                          />
                          <input
                            type="text"
                            value={item.videoUrl || ''}
                            placeholder="Paste YouTube link or direct .mp4 URL"
                            aria-label="Video URL"
                            onChange={(e) => {
                              const nextUrl = e.target.value;
                              const autoThumb = isYouTubeUrl(nextUrl)
                                ? getYouTubeThumbnailUrl(nextUrl)
                                : null;
                              setGalleryDraft((prev) =>
                                prev.map((g) =>
                                  g.id === item.id
                                    ? {
                                        ...g,
                                        videoUrl: nextUrl,
                                        image:
                                          g.image && g.image.startsWith('data:image/')
                                            ? g.image
                                            : autoThumb || g.image,
                                      }
                                    : g
                                )
                              );
                            }}
                            className="w-full min-h-[40px] px-3 py-1.5 text-[13px] bg-[#FFFFFF] border border-[#123D29]/18 rounded-[4px] text-[#123D29]"
                          />

                          {item.videoUrl && (
                            <details className="rounded-[4px] border border-[#123D29]/12 bg-[#F8F7F1] p-2">
                              <summary className="text-[12.5px] font-semibold text-[#123D29] cursor-pointer">
                                Preview Video Player
                              </summary>
                              <div className="mt-2">
                                <MediaPreview
                                  refValue={item.videoUrl}
                                  type="video"
                                  alt={item.title}
                                  className="w-full aspect-video object-cover"
                                />
                              </div>
                            </details>
                          )}

                          {confirmDeleteGalleryId === item.id ? (
                            <div className="grid grid-cols-2 gap-2 mt-auto">
                              <button
                                type="button"
                                onClick={() => handleDeleteGalleryItem(item)}
                                className="min-h-[42px] bg-[#7A2020] text-[#FFFFFF] text-[13.5px] font-semibold rounded-[4px] cursor-pointer"
                              >
                                Yes, Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteGalleryId(null)}
                                className="min-h-[42px] border border-[#123D29]/25 text-[#123D29] text-[13.5px] rounded-[4px] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteGalleryId(item.id)}
                              className="mt-auto min-h-[42px] w-full inline-flex items-center justify-center gap-2 border border-[#7A2020]/30 text-[#7A2020] hover:bg-[#FDF2F2] text-[14px] font-semibold rounded-[4px] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span>Delete Video</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Separate Photos Grid */}
              <div className="space-y-4">
                <h3 className="font-display text-[22px] text-[#123D29]">
                  Gallery Photos ({galleryPhotos.length})
                </h3>

                {galleryPhotos.length === 0 ? (
                  <div className="bg-[#FDFCF8] border border-dashed border-[#123D29]/25 rounded-[6px] p-8 text-center text-[14.5px] text-[#4A5B52]">
                    No photos yet. Click &ldquo;Add New Photo&rdquo; above to add one.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {galleryPhotos.map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] overflow-hidden shadow-sm flex flex-col"
                      >
                        <div className="relative">
                          <MediaPreview
                            refValue={item.image}
                            type="image"
                            alt={item.title}
                            className="w-full h-48 object-cover rounded-none"
                          />
                          <span className="absolute top-2 left-2 px-2.5 py-1 bg-[#123D29]/90 text-[#F8F7F1] text-[11px] font-semibold uppercase tracking-[0.08em] rounded-[2px]">
                            {item.category}
                          </span>
                        </div>

                        <div className="p-4 flex-1 flex flex-col gap-2.5">
                          {/* Per-photo Upload / Change Photo button */}
                          <label className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 bg-[#F8F7F1] hover:bg-[#EAE6D8] border-2 border-[#123D29]/30 hover:border-[#123D29] text-[#123D29] text-[13.5px] font-semibold rounded-[4px] cursor-pointer transition-colors">
                            {uploadingKey === `gal-photo-${item.id}` ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Upload className="w-4 h-4 text-[#7D6234]" />
                            )}
                            <span>Upload / Change Photo</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                void handleImageUpload(
                                  file,
                                  `gal-photo-${item.id}`,
                                  'gallery',
                                  false,
                                  (url) =>
                                    setGalleryDraft((prev) =>
                                      prev.map((g) =>
                                        g.id === item.id
                                          ? { ...g, image: url }
                                          : g
                                      )
                                    )
                                );
                              }}
                            />
                          </label>

                          <input
                            type="text"
                            value={item.title}
                            aria-label="Gallery photo title"
                            onChange={(e) =>
                              setGalleryDraft((prev) =>
                                prev.map((g) =>
                                  g.id === item.id ? { ...g, title: e.target.value } : g
                                )
                              )
                            }
                            className="w-full min-h-[42px] px-3 py-1.5 text-[14px] font-medium bg-[#FFFFFF] border border-[#123D29]/20 rounded-[4px] text-[#123D29]"
                          />
                          <select
                            value={item.category}
                            aria-label="Photo category"
                            onChange={(e) =>
                              setGalleryDraft((prev) =>
                                prev.map((g) =>
                                  g.id === item.id
                                    ? {
                                        ...g,
                                        category: e.target.value as Exclude<
                                          GalleryCategory,
                                          'ALL'
                                        >,
                                      }
                                    : g
                                )
                              )
                            }
                            className="w-full min-h-[38px] px-2.5 py-1 text-[13px] bg-[#FFFFFF] border border-[#123D29]/18 rounded-[4px] text-[#123D29]"
                          >
                            {GALLERY_UPLOAD_CATEGORIES.filter((c) => c !== 'VIDEOS').map(
                              (cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              )
                            )}
                          </select>

                          {confirmDeleteGalleryId === item.id ? (
                            <div className="grid grid-cols-2 gap-2 mt-auto">
                              <button
                                type="button"
                                onClick={() => handleDeleteGalleryItem(item)}
                                className="min-h-[42px] bg-[#7A2020] text-[#FFFFFF] text-[13.5px] font-semibold rounded-[4px] cursor-pointer"
                              >
                                Yes, Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteGalleryId(null)}
                                className="min-h-[42px] border border-[#123D29]/25 text-[#123D29] text-[13.5px] rounded-[4px] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteGalleryId(item.id)}
                              className="mt-auto min-h-[42px] w-full inline-flex items-center justify-center gap-2 border border-[#7A2020]/30 text-[#7A2020] hover:bg-[#FDF2F2] text-[14px] font-semibold rounded-[4px] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-6 shadow-sm">
                <button
                  type="button"
                  disabled={saving || Boolean(uploadingKey)}
                  onClick={() => void handleSaveGallery()}
                  className={saveBtnClass}
                >
                  {saving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 text-[#E6D5B3]" />
                  )}
                  <span>Save Gallery ({galleryDraft.length} items)</span>
                </button>
              </div>
            </section>
          )}

          {/* 8. CONTACT DETAILS */}
          {activeTab === 'contact' && (
            <section className="space-y-6">
              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-8 space-y-5 shadow-sm">
                <div>
                  <h2 className="font-display text-[26px] text-[#123D29]">
                    Contact Details
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[#4A5B52]">
                    When you change your phone or WhatsApp number here, it updates everywhere on the website including Call and WhatsApp buttons.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className={labelClass}>
                      Phone Number (for Call button &amp; display)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={contactDraft.phoneDisplay}
                      onChange={(e) =>
                        setContactDraft((prev) => ({
                          ...prev,
                          phoneDisplay: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-whatsapp" className={labelClass}>
                      WhatsApp Number (with country code)
                    </label>
                    <input
                      id="contact-whatsapp"
                      type="tel"
                      value={contactDraft.whatsappNumber}
                      placeholder="e.g. 919831799925"
                      onChange={(e) =>
                        setContactDraft((prev) => ({
                          ...prev,
                          whatsappNumber: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="p-4 bg-[#F8F7F1] border border-[#B99A62]/35 rounded-[4px] text-[13.5px] text-[#2D4438] space-y-1">
                  <p className="font-semibold text-[#123D29]">
                    Live Button Preview:
                  </p>
                  <p>Call button dials: {contactDraft.phoneDisplay || '—'}</p>
                  <p>WhatsApp opens: wa.me/{cleanWaDigits || '—'}</p>
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={contactDraft.email}
                    onChange={(e) =>
                      setContactDraft((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-address-1" className={labelClass}>
                    Address Line 1
                  </label>
                  <input
                    id="contact-address-1"
                    type="text"
                    value={contactDraft.addressLine1}
                    onChange={(e) =>
                      setContactDraft((prev) => ({
                        ...prev,
                        addressLine1: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-address-2" className={labelClass}>
                    Address Line 2 (City, State, PIN)
                  </label>
                  <input
                    id="contact-address-2"
                    type="text"
                    value={contactDraft.addressLine2}
                    onChange={(e) =>
                      setContactDraft((prev) => ({
                        ...prev,
                        addressLine2: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-website" className={labelClass}>
                    Website
                  </label>
                  <input
                    id="contact-website"
                    type="text"
                    value={contactDraft.websiteDisplay}
                    onChange={(e) =>
                      setContactDraft((prev) => ({
                        ...prev,
                        websiteDisplay: e.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>

                <div className="pt-4 border-t border-[#123D29]/12">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleSaveContact()}
                    className={saveBtnClass}
                  >
                    {saving ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Save className="w-5 h-5 text-[#E6D5B3]" />
                    )}
                    <span>Save Contact Details</span>
                  </button>
                </div>
              </div>

              {/* Optional Restore Defaults card */}
              <div className="bg-[#FDFCF8] border border-[#123D29]/15 rounded-[6px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-[16px] font-semibold text-[#123D29]">
                    Restore Original Website Content
                  </h3>
                  <p className="text-[13.5px] text-[#4A5B52]">
                    Resets all text and photos back to the starting template.
                  </p>
                </div>

                {confirmReset ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleResetDefaults()}
                      className="min-h-[44px] px-4 py-2 bg-[#7A2020] hover:bg-[#932828] text-[#FFFFFF] text-[14px] font-semibold rounded-[4px] cursor-pointer"
                    >
                      Yes, Reset All
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="min-h-[44px] px-4 py-2 border border-[#123D29]/25 text-[#123D29] text-[14px] font-medium rounded-[4px] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="shrink-0 min-h-[44px] inline-flex items-center gap-2 px-4 py-2 border border-[#123D29]/25 text-[#123D29] hover:border-[#7A2020] hover:text-[#7A2020] text-[14px] font-semibold rounded-[4px] cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset to Default</span>
                  </button>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
