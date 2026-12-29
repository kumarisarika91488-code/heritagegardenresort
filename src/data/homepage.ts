/**
 * Centralized homepage data for Heritage Garden Resort.
 * All image paths are representative placeholders until authentic resort
 * photography is uploaded via the future Admin Panel.
 */

export const MEDIA_ASSETS = {
  heroEstate: '/src/assets/images/hero_resort_estate_1798542105234.jpg',
  gardenCourtyard: '/src/assets/images/about_garden_courtyard_1798542105978.jpg',
  luxurySuite: '/src/assets/images/room_luxury_suite_1798542103946.jpg',
  weddingLawn: '/src/assets/images/wedding_lawn_evening_1798542105331.jpg',
  banquetHall: '/src/assets/images/banquet_gathering_hall_1798542107640.jpg',
  diningExperience: '/src/assets/images/dining_experience_1798542107043.jpg',
} as const;

export const PROVISIONAL_CONTACT = {
  name: 'HERITAGE GARDEN RESORT',
  addressLine1: 'Near Shakti Chowk, Tilatand, New Hirak Road,',
  addressLine2: 'Dhanbad, Jharkhand - 826006',
  fullAddress:
    'Near Shakti Chowk, Tilatand, New Hirak Road, Dhanbad, Jharkhand - 826006',
  phoneDisplay: '+91 98317 99925',
  phoneHref: 'tel:+919831799925',
  email: 'business@hgresorts.in',
  emailHref: 'mailto:business@hgresorts.in',
  websiteDisplay: 'hgresorts.in',
  websiteHref: 'https://hgresorts.in',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Heritage+Garden+Resort+Near+Shakti+Chowk+Tilatand+New+Hirak+Road+Dhanbad+Jharkhand+826006',
};

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'estate',
    image: MEDIA_ASSETS.heroEstate,
    alt: 'Representative luxury Indian garden resort pavilion and reflecting pool at dusk',
    caption: 'Garden Pavilion & Reflecting Lawn',
  },
  {
    id: 'courtyard',
    image: MEDIA_ASSETS.gardenCourtyard,
    alt: 'Representative serene manicured garden courtyard and shaded veranda',
    caption: 'Tranquil Courtyard Gardens',
  },
  {
    id: 'weddings',
    image: MEDIA_ASSETS.weddingLawn,
    alt: 'Representative outdoor wedding lawn illuminated under warm twilight lights',
    caption: 'Evening Celebrations & Lawns',
  },
];

export interface RoomCategory {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  presetTopic: string;
  amenitiesNote: string;
  details: string[];
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'deluxe-room',
    slug: 'rooms-suites',
    name: 'Deluxe Room',
    subtitle: 'Quiet Comfort',
    shortDescription:
      'A thoughtfully composed room designed for restful stays, warm hospitality, and calm resort surroundings.',
    fullDescription:
      'Designed as a serene retreat within Heritage Garden Resort, the Deluxe Room offers quiet comfort and understated elegance for solo travellers, couples, and visiting families. Please connect with our reservations desk for verified room specifications, bedding configurations, and current tariffs.',
    image: MEDIA_ASSETS.luxurySuite,
    imageAlt: 'Representative luxury resort room interior with warm ivory linens and teakwood accents',
    imagePosition: 'object-center',
    presetTopic: 'room-stay',
    amenitiesNote: 'Verified amenity list and current tariff provided on enquiry.',
    details: [
      'Guest accommodation enquiries handled directly by our Dhanbad desk',
      'Room size, bedding options, and exact inclusions confirmed prior to booking',
      'Representative photograph — replaceable with authentic resort photography',
    ],
  },
  {
    id: 'premium-room',
    slug: 'room-details',
    name: 'Premium Room',
    subtitle: 'Elevated Calm',
    shortDescription:
      'Generously proportioned comfort with refined finishes and attentive service for unhurried stays.',
    fullDescription:
      'Created for guests seeking extra space and elevated tranquility, our Premium Room pairs calm natural textures with attentive hospitality. Reach out to our team for confirmed inclusions, seasonal pricing, and availability for your travel dates.',
    image: MEDIA_ASSETS.gardenCourtyard,
    imageAlt: 'Representative serene courtyard view and shaded veranda lounge at a luxury resort',
    imagePosition: 'object-right',
    presetTopic: 'room-stay',
    amenitiesNote: 'Verified amenity list and current tariff provided on enquiry.',
    details: [
      'Ideal for extended stays, wedding family guests, and corporate visits',
      'Verified room amenities and exact rate card shared on request',
      'Representative photograph — replaceable with authentic resort photography',
    ],
  },
  {
    id: 'garden-view-room',
    slug: 'rooms-suites',
    name: 'Garden View Room',
    subtitle: 'Nature Inspired',
    shortDescription:
      'Awaken to peaceful greenery and soft daylight in a serene setting embraced by landscaped gardens.',
    fullDescription:
      'Positioned to frame the calm green character of our surroundings, the Garden View Room invites gentle morning light and peaceful moments throughout your stay. Contact our reservations desk directly to confirm current availability and room specifications.',
    image: MEDIA_ASSETS.luxurySuite,
    imageAlt: 'Representative luxury suite opening onto a peaceful green garden terrace',
    imagePosition: 'object-left',
    presetTopic: 'room-stay',
    amenitiesNote: 'Verified amenity list and current tariff provided on enquiry.',
    details: [
      'Thoughtfully oriented toward tranquil garden greenery',
      'Verified in-room inclusions and seasonal tariffs shared on enquiry',
      'Representative photograph — replaceable with authentic resort photography',
    ],
  },
].map((room) => ({
  ...room,
  image:
    room.id === 'premium-room'
      ? MEDIA_ASSETS.gardenCourtyard
      : room.image,
}));

export interface CelebrationCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  path: string;
}

export const CELEBRATION_CARDS: CelebrationCard[] = [
  {
    id: 'wedding-celebrations',
    title: 'Wedding Celebrations',
    description:
      'Dedicated settings and warm hospitality crafted for timeless multi-day wedding ceremonies.',
    image: MEDIA_ASSETS.weddingLawn,
    imageAlt: 'Representative outdoor Indian wedding mandap under warm evening lights',
    imagePosition: 'object-center',
    path: '/celebrations/weddings',
  },
  {
    id: 'wedding-lawn',
    title: 'Wedding Lawn',
    description:
      'Open-air landscaped lawns offering an expansive, graceful backdrop for evening celebrations.',
    image: MEDIA_ASSETS.heroEstate,
    imageAlt: 'Representative expansive manicured resort garden lawn at twilight',
    imagePosition: 'object-left',
    path: '/celebrations/wedding-lawn',
  },
  {
    id: 'reception',
    title: 'Reception',
    description:
      'Candlelit elegance and flexible seating arrangements tailored for memorable evening receptions.',
    image: MEDIA_ASSETS.diningExperience,
    imageAlt: 'Representative warm candlelit hospitality setting for evening receptions',
    imagePosition: 'object-center',
    path: '/celebrations/weddings',
  },
  {
    id: 'special-events',
    title: 'Special Events',
    description:
      'Anniversaries, milestone dinners, and family gatherings hosted with thoughtful attention.',
    image: MEDIA_ASSETS.banquetHall,
    imageAlt: 'Representative refined banquet pavilion decorated for special gatherings',
    imagePosition: 'object-center',
    path: '/celebrations/special-events',
  },
];

export interface BanquetHighlight {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const BANQUET_HIGHLIGHTS: BanquetHighlight[] = [
  {
    id: 'banquet-hall',
    number: '01',
    title: 'Banquet Hall',
    description:
      'An understated indoor event space suited for receptions, family celebrations, and formal dining. Verified capacity shared on enquiry.',
  },
  {
    id: 'corporate-meetings',
    number: '02',
    title: 'Corporate Meetings',
    description:
      'Calm, focused environments supporting executive meetings, workshops, and team offsites in Dhanbad.',
  },
  {
    id: 'conference-events',
    number: '03',
    title: 'Conference Events',
    description:
      'Flexible layouts for seminars and institutional gatherings. Contact our events desk for confirmed setup specifications.',
  },
];

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  path: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'beautiful-garden',
    title: 'Beautiful Garden',
    description: 'Calm manicured lawns and lush green spaces designed for unhurried moments and gatherings.',
    image: MEDIA_ASSETS.gardenCourtyard,
    imageAlt: 'Representative landscaped resort garden courtyard',
    imagePosition: 'object-center',
    path: '/experiences/facilities',
  },
  {
    id: 'guest-accommodation',
    title: 'Guest Accommodation',
    description: 'Peaceful rooms curated for visiting families, wedding guests, and weekend travellers.',
    image: MEDIA_ASSETS.luxurySuite,
    imageAlt: 'Representative serene guest bedroom interior',
    imagePosition: 'object-center',
    path: '/stay/rooms-suites',
  },
  {
    id: 'event-spaces',
    title: 'Event Spaces',
    description: 'Adaptable indoor halls and open-air lawns suited for weddings, receptions, and meetings.',
    image: MEDIA_ASSETS.banquetHall,
    imageAlt: 'Representative luxury banquet gathering hall',
    imagePosition: 'object-center',
    path: '/celebrations',
  },
  {
    id: 'restaurant-dining',
    title: 'Restaurant & Dining',
    description: 'An inviting dining atmosphere complemented by warm hospitality and shared meals.',
    image: MEDIA_ASSETS.diningExperience,
    imageAlt: 'Representative warm resort restaurant dining setting',
    imagePosition: 'object-center',
    path: '/experiences/dining',
  },
  {
    id: 'parking',
    title: 'Parking',
    description: 'On-site guest arrival and parking convenience confirmed for stays and event gatherings.',
    image: MEDIA_ASSETS.heroEstate,
    imageAlt: 'Representative resort arrival estate view',
    imagePosition: 'object-right',
    path: '/experiences/facilities',
  },
  {
    id: 'hospitality-desk',
    title: 'Other Verified Facilities',
    description: 'Connect with our desk for the latest confirmed list of estate amenities and guest services.',
    image: MEDIA_ASSETS.weddingLawn,
    imageAlt: 'Representative evening resort lawn ambiance',
    imagePosition: 'object-center',
    path: '/experiences/facilities',
  },
];

export type GalleryCategory =
  | 'ALL'
  | 'ROOMS'
  | 'WEDDINGS'
  | 'GARDEN'
  | 'EVENTS'
  | 'DINING'
  | 'VIDEOS';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'ALL'>;
  title: string;
  caption: string;
  type: 'image' | 'video';
  image: string;
  imageAlt: string;
  videoUrl?: string;
  span?: 'wide' | 'tall' | 'standard';
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'ALL',
  'ROOMS',
  'WEDDINGS',
  'GARDEN',
  'EVENTS',
  'DINING',
  'VIDEOS',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-garden-1',
    category: 'GARDEN',
    title: 'Estate Pavilion & Lawn',
    caption: 'Representative garden resort twilight view — replaceable via Admin Panel.',
    type: 'image',
    image: MEDIA_ASSETS.heroEstate,
    imageAlt: 'Representative luxury garden resort estate at dusk',
    span: 'wide',
  },
  {
    id: 'gal-rooms-1',
    category: 'ROOMS',
    title: 'Private Suite Sanctuary',
    caption: 'Representative calm guest room interior — replaceable via Admin Panel.',
    type: 'image',
    image: MEDIA_ASSETS.luxurySuite,
    imageAlt: 'Representative luxury bedroom suite opening onto greenery',
    span: 'standard',
  },
  {
    id: 'gal-weddings-1',
    category: 'WEDDINGS',
    title: 'Evening Wedding Lawn',
    caption: 'Representative outdoor wedding mandap setup — replaceable via Admin Panel.',
    type: 'image',
    image: MEDIA_ASSETS.weddingLawn,
    imageAlt: 'Representative illuminated outdoor Indian wedding lawn',
    span: 'wide',
  },
  {
    id: 'gal-events-1',
    category: 'EVENTS',
    title: 'Banquet Gathering Space',
    caption: 'Representative banquet and conference hall — replaceable via Admin Panel.',
    type: 'image',
    image: MEDIA_ASSETS.banquetHall,
    imageAlt: 'Representative banquet hall with garden views',
    span: 'standard',
  },
  {
    id: 'gal-dining-1',
    category: 'DINING',
    title: 'Candlelit Dining Room',
    caption: 'Representative dining experience atmosphere — replaceable via Admin Panel.',
    type: 'image',
    image: MEDIA_ASSETS.diningExperience,
    imageAlt: 'Representative evening resort dining experience',
    span: 'standard',
  },
  {
    id: 'gal-garden-2',
    category: 'GARDEN',
    title: 'Shaded Courtyard Walk',
    caption: 'Representative courtyard veranda and pathways — replaceable via Admin Panel.',
    type: 'image',
    image: MEDIA_ASSETS.gardenCourtyard,
    imageAlt: 'Representative lush green resort courtyard garden',
    span: 'standard',
  },
  {
    id: 'gal-video-1',
    category: 'VIDEOS',
    title: 'Resort Walkthrough Film',
    caption: 'Video showcase slot ready for authentic resort film upload via the future Admin Panel.',
    type: 'video',
    image: MEDIA_ASSETS.heroEstate,
    imageAlt: 'Video placeholder for Heritage Garden Resort walkthrough film',
    span: 'wide',
  },
];

export interface GuestReview {
  id: string;
  author: string;
  rating: number;
  feedback: string;
  source?: string;
}

/**
 * Intentionally empty until verified genuine customer reviews are supplied by the resort.
 * We never fabricate fake guest names, quotes, or ratings.
 */
export const VERIFIED_GUEST_REVIEWS: GuestReview[] = [];
