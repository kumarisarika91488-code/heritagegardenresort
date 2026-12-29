import { MEDIA_ASSETS } from './homepage';

/**
 * Brand philosophy & vision content data.
 * All image paths are replaceable assets until authentic resort photography is uploaded.
 * Proposed copy avoids invented historical dates, awards, certifications, or founder claims.
 */
export const PHILOSOPHY_MEDIA = {
  heroGoldenHour: '/src/assets/images/philosophy_hero_golden_hour_1798543587229.jpg',
  architectureDetail: '/src/assets/images/philosophy_architecture_detail_1798543587962.jpg',
  sanctuaryPanorama: '/src/assets/images/philosophy_sanctuary_panorama_1798543589995.jpg',
  visionSunset: '/src/assets/images/philosophy_vision_sunset_1798543588777.jpg',
  gardenCourtyard: MEDIA_ASSETS.gardenCourtyard,
  diningAtmosphere: MEDIA_ASSETS.diningExperience,
  weddingLawn: MEDIA_ASSETS.weddingLawn,
  luxurySuite: MEDIA_ASSETS.luxurySuite,
  heroEstate: MEDIA_ASSETS.heroEstate,
} as const;

export interface CorePhilosophyCard {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const CORE_PHILOSOPHY_CARDS: CorePhilosophyCard[] = [
  {
    number: '01',
    title: 'Nature in Harmony',
    description:
      'Celebrating the beauty of natural surroundings and creating an atmosphere of peace, freshness and connection.',
    image: PHILOSOPHY_MEDIA.gardenCourtyard,
    imageAlt: 'Representative shaded luxury courtyard garden surrounded by lush greenery',
  },
  {
    number: '02',
    title: 'The Art of Hospitality',
    description:
      'Believing in warm welcomes, thoughtful attention and experiences that make every guest feel valued.',
    image: PHILOSOPHY_MEDIA.architectureDetail,
    imageAlt: 'Representative welcoming brass flower vessel inside a sandstone archway',
  },
  {
    number: '03',
    title: 'Celebrations & Togetherness',
    description:
      'Providing a welcoming setting for meaningful gatherings, joyful celebrations and unforgettable occasions.',
    image: PHILOSOPHY_MEDIA.weddingLawn,
    imageAlt: 'Representative illuminated outdoor celebration lawn prepared for gatherings',
  },
  {
    number: '04',
    title: 'Timeless Experiences',
    description:
      'Creating memorable experiences through comfort, elegance and attention to the little details.',
    image: PHILOSOPHY_MEDIA.luxurySuite,
    imageAlt: 'Representative serene luxury resort room opening onto a tranquil garden',
  },
];

export interface HeritageValue {
  id: string;
  title: string;
  icon: 'heart' | 'spark' | 'calendar' | 'users';
}

export const HERITAGE_VALUES: HeritageValue[] = [
  { id: 'warm-hospitality', title: 'Warm Hospitality', icon: 'heart' },
  { id: 'comfort-care', title: 'Comfort & Care', icon: 'spark' },
  { id: 'memorable-celebrations', title: 'Memorable Celebrations', icon: 'calendar' },
  { id: 'trust-togetherness', title: 'Trust & Togetherness', icon: 'users' },
];
