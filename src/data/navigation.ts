export type Language = 'en' | 'hi';

export interface NavSubItem {
  id: string;
  label: string;
  path: string;
  description: string;
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
  megaMenu?: {
    kicker: string;
    title: string;
    description: string;
    overviewLabel: string;
    links: NavSubItem[];
  };
}

export interface SiteCopy {
  location: string;
  whatsappLabel: string;
  contactLabel: string;
  bookCta: string;
  bookCtaShort: string;
  callNow: string;
  whatsappEnquiry: string;
  languageLabel: string;
  closeMenu: string;
  openMenu: string;
  skipToContent: string;
  activePageLabel: string;
  conciergeDeskLabel: string;
  menuLabel: string;
  bookingModal: {
    kicker: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    enquiryTypeLabel: string;
    dateLabel: string;
    guestsLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitLabel: string;
    whatsappDirectLabel: string;
    successTitle: string;
    successBody: string;
    continueWhatsapp: string;
    closeLabel: string;
    errorRequired: string;
    errorPhone: string;
    enquiryOptions: { value: string; label: string }[];
  };
  navigation: NavItem[];
  routeDescriptions: Record<string, { title: string; parent?: string; note: string }>;
}

export const RESORT_INFO = {
  brandName: 'Heritage Garden Resort',
  logoSrc: '/assets/aistudio/download__17__775ee06a.jpg',
  phoneDisplay: '+91 98317 99925',
  phoneHref: 'tel:+919831799925',
  whatsappNumber: '919831799925',
  whatsappHref:
    'https://wa.me/919831799925?text=Hello%20Heritage%20Garden%20Resort%2C%20I%20would%20like%20to%20enquire%20about%20a%20stay%20or%20celebration.',
  email: 'business@hgresorts.in',
};

export const SITE_COPY: Record<Language, SiteCopy> = {
  en: {
    location: 'Dhanbad, Jharkhand, India',
    whatsappLabel: 'WhatsApp',
    contactLabel: 'Contact',
    bookCta: 'BOOK YOUR STAY',
    bookCtaShort: 'BOOK',
    callNow: 'Call Now',
    whatsappEnquiry: 'WhatsApp Enquiry',
    languageLabel: 'English',
    closeMenu: 'Close navigation menu',
    openMenu: 'Open navigation menu',
    skipToContent: 'Skip to main content',
    activePageLabel: 'Current View',
    conciergeDeskLabel: 'Reservations Desk',
    menuLabel: 'Menu',
    bookingModal: {
      kicker: 'Private Reservations',
      title: 'Begin Your Enquiry',
      subtitle:
        'Share your preferred dates and occasion. Our hospitality desk in Dhanbad responds promptly with availability and bespoke arrangements.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your full name',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '+91 98317 99925',
      enquiryTypeLabel: 'Occasion or Stay',
      dateLabel: 'Preferred Date',
      guestsLabel: 'Estimated Guests',
      notesLabel: 'Special Requests (Optional)',
      notesPlaceholder: 'Suite preference, wedding dates, dining requirements...',
      submitLabel: 'Submit Enquiry',
      whatsappDirectLabel: 'Or message us directly on WhatsApp',
      successTitle: 'Enquiry Received',
      successBody:
        'Thank you for choosing Heritage Garden Resort. Our reservations team will reach out shortly, or you may continue directly on WhatsApp.',
      continueWhatsapp: 'Continue on WhatsApp',
      closeLabel: 'Done',
      errorRequired: 'Please enter your name and phone number.',
      errorPhone: 'Please provide a valid phone number (at least 10 digits).',
      enquiryOptions: [
        { value: 'room-stay', label: 'Rooms & Suites Stay' },
        { value: 'wedding', label: 'Destination Wedding' },
        { value: 'wedding-lawn', label: 'Wedding Lawn Booking' },
        { value: 'special-event', label: 'Private & Special Events' },
        { value: 'dining', label: 'Dining Reservation' },
      ],
    },
    navigation: [
      { id: 'home', label: 'HOME', path: '/' },
      { id: 'about', label: 'ABOUT', path: '/about' },
      {
        id: 'stay',
        label: 'STAY',
        path: '/stay',
        megaMenu: {
          kicker: 'Sanctuary',
          title: 'Stay',
          description:
            'Restful garden-facing suites and understated luxury rooms thoughtfully designed for unhurried comfort.',
          overviewLabel: 'Explore Stay Overview',
          links: [
            {
              id: 'rooms-suites',
              label: 'Rooms & Suites',
              path: '/stay/rooms-suites',
              description: 'Browse our serene collection of garden rooms and signature suites.',
            },
            {
              id: 'room-details',
              label: 'Room Details',
              path: '/stay/room-details',
              description: 'Floor layouts, fine amenities, views, and bespoke in-room privileges.',
            },
          ],
        },
      },
      {
        id: 'celebrations',
        label: 'CELEBRATIONS',
        path: '/celebrations',
        megaMenu: {
          kicker: 'Gatherings',
          title: 'Celebrations',
          description:
            'Timeless open-air lawns and grand venues tailored for memorable weddings and cherished family milestones.',
          overviewLabel: 'Explore All Venues',
          links: [
            {
              id: 'weddings',
              label: 'Weddings',
              path: '/celebrations/weddings',
              description: 'Bespoke wedding planning, ceremonial spaces, and guest hospitality.',
            },
            {
              id: 'wedding-lawn',
              label: 'Wedding Lawn',
              path: '/celebrations/wedding-lawn',
              description: 'Expansive manicured gardens crafted for grand evening receptions.',
            },
            {
              id: 'special-events',
              label: 'Special Events',
              path: '/celebrations/special-events',
              description: 'Anniversaries, corporate retreats, and private cultural gatherings.',
            },
          ],
        },
      },
      {
        id: 'experiences',
        label: 'EXPERIENCES',
        path: '/experiences',
        megaMenu: {
          kicker: 'Lifestyle',
          title: 'Experiences',
          description:
            'Seasonal regional gastronomy, tranquil estate grounds, and glimpses of life across Heritage Garden Resort.',
          overviewLabel: 'Explore Experiences',
          links: [
            {
              id: 'dining',
              label: 'Dining',
              path: '/experiences/dining',
              description: 'Refined regional delicacies, courtyard dining, and private feasts.',
            },
            {
              id: 'facilities',
              label: 'Facilities',
              path: '/experiences/facilities',
              description: 'Landscaped walkways, event services, parking, and concierge care.',
            },
            {
              id: 'gallery',
              label: 'Gallery',
              path: '/experiences/gallery',
              description: 'A curated visual journal of our gardens, interiors, and celebrations.',
            },
          ],
        },
      },
      { id: 'contact', label: 'CONTACT', path: '/contact' },
    ],
    routeDescriptions: {
      '/': {
        title: 'Home',
        note: 'Primary arrival view. Existing hero section and page content remain preserved beneath this header.',
      },
      '/about': {
        title: 'About',
        note: 'Heritage, hospitality philosophy, and story of Heritage Garden Resort in Dhanbad.',
      },
      '/stay': {
        title: 'Stay',
        note: 'Overview of luxury accommodations and tranquil garden sanctuaries.',
      },
      '/stay/rooms-suites': {
        title: 'Rooms & Suites',
        parent: 'Stay',
        note: 'Curated suite categories, availability, and refined comfort options.',
      },
      '/stay/room-details': {
        title: 'Room Details',
        parent: 'Stay',
        note: 'Detailed specifications, amenities, bedding, and garden view highlights.',
      },
      '/celebrations': {
        title: 'Celebrations',
        parent: undefined,
        note: 'Grand venues and curated event hosting across our lush estate.',
      },
      '/celebrations/weddings': {
        title: 'Weddings',
        parent: 'Celebrations',
        note: 'Full-service destination wedding hospitality and ceremonial venues.',
      },
      '/celebrations/wedding-lawn': {
        title: 'Wedding Lawn',
        parent: 'Celebrations',
        note: 'Manicured open-air garden lawn designed for signature receptions.',
      },
      '/celebrations/special-events': {
        title: 'Special Events',
        parent: 'Celebrations',
        note: 'Private celebrations, milestone dinners, and executive gatherings.',
      },
      '/experiences': {
        title: 'Experiences',
        note: 'Dining, grounds, leisure amenities, and visual highlights.',
      },
      '/experiences/dining': {
        title: 'Dining',
        parent: 'Experiences',
        note: 'Seasonal menus, regional specialties, and intimate dining spaces.',
      },
      '/experiences/facilities': {
        title: 'Facilities',
        parent: 'Experiences',
        note: 'Estate conveniences, event infrastructure, and guest services.',
      },
      '/experiences/gallery': {
        title: 'Gallery',
        parent: 'Experiences',
        note: 'Photographic showcase of our architecture, gardens, and celebrations.',
      },
      '/contact': {
        title: 'Contact',
        note: 'Direct telephone, WhatsApp desk, and directions to Dhanbad, Jharkhand.',
      },
    },
  },
  hi: {
    location: 'धनबाद, झारखंड, भारत',
    whatsappLabel: 'व्हाट्सएप',
    contactLabel: 'संपर्क',
    bookCta: 'स्टे बुक करें',
    bookCtaShort: 'बुक करें',
    callNow: 'अभी कॉल करें',
    whatsappEnquiry: 'व्हाट्सएप पूछताछ',
    languageLabel: 'हिन्दी',
    closeMenu: 'नेविगेशन मेनू बंद करें',
    openMenu: 'नेविगेशन मेनू खोलें',
    skipToContent: 'मुख्य सामग्री पर जाएं',
    activePageLabel: 'वर्तमान पृष्ठ',
    conciergeDeskLabel: 'आरक्षण सहायता',
    menuLabel: 'मेनू',
    bookingModal: {
      kicker: 'व्यक्तिगत आरक्षण',
      title: 'अपनी पूछताछ प्रारंभ करें',
      subtitle:
        'अपनी पसंदीदा तिथियाँ और अवसर साझा करें। धनबाद में हमारी आतिथ्य टीम शीघ्र ही उपलब्धता और विवरण के साथ संपर्क करेगी।',
      nameLabel: 'पूरा नाम',
      namePlaceholder: 'आपका पूरा नाम',
      phoneLabel: 'फोन / व्हाट्सएप नंबर',
      phonePlaceholder: '+91 98317 99925',
      enquiryTypeLabel: 'अवसर या ठहराव',
      dateLabel: 'पसंदीदा तिथि',
      guestsLabel: 'अनुमानित अतिथि',
      notesLabel: 'विशेष अनुरोध (वैकल्पिक)',
      notesPlaceholder: 'कक्ष की पसंद, विवाह तिथि, भोजन व्यवस्था...',
      submitLabel: 'पूछताछ भेजें',
      whatsappDirectLabel: 'या सीधे व्हाट्सएप पर संदेश भेजें',
      successTitle: 'पूछताछ प्राप्त हुई',
      successBody:
        'हेरिटेज गार्डन रिज़ॉर्ट चुनने के लिए धन्यवाद। हमारी टीम शीघ्र संपर्क करेगी, या आप सीधे व्हाट्सएप पर बात कर सकते हैं।',
      continueWhatsapp: 'व्हाट्सएप पर जारी रखें',
      closeLabel: 'पूर्ण',
      errorRequired: 'कृपया अपना नाम और फोन नंबर दर्ज करें।',
      errorPhone: 'कृपया मान्य फोन नंबर दर्ज करें (कम से कम 10 अंक)।',
      enquiryOptions: [
        { value: 'room-stay', label: 'कमरे और सुइट्स' },
        { value: 'wedding', label: 'विवाह समारोह' },
        { value: 'wedding-lawn', label: 'वेडिंग लॉन बुकिंग' },
        { value: 'special-event', label: 'निजी एवं विशेष आयोजन' },
        { value: 'dining', label: 'डाइनिंग आरक्षण' },
      ],
    },
    navigation: [
      { id: 'home', label: 'होम', path: '/' },
      { id: 'about', label: 'हमारे बारे में', path: '/about' },
      {
        id: 'stay',
        label: 'ठहराव',
        path: '/stay',
        megaMenu: {
          kicker: 'विश्राम स्थल',
          title: 'ठहराव',
          description:
            'शांत उद्यानों से घिरे सुरुचिपूर्ण कमरे और सुइट्स जो आरामदायक अनुभव के लिए तैयार किए गए हैं।',
          overviewLabel: 'सभी आवास देखें',
          links: [
            {
              id: 'rooms-suites',
              label: 'कमरे और सुइट्स',
              path: '/stay/rooms-suites',
              description: 'हमारे शांत गार्डन रूम और सिग्नेचर सुइट्स का संग्रह देखें।',
            },
            {
              id: 'room-details',
              label: 'कमरे का विवरण',
              path: '/stay/room-details',
              description: 'कक्ष की सुविधाएँ, आकार, दृश्य और विशिष्ट सेवाएँ।',
            },
          ],
        },
      },
      {
        id: 'celebrations',
        label: 'समारोह',
        path: '/celebrations',
        megaMenu: {
          kicker: 'आयोजन',
          title: 'समारोह',
          description:
            'भव्य विवाह और पारिवारिक अवसरों के लिए खुले हरे-भरे लॉन और सुंदर स्थल।',
          overviewLabel: 'सभी स्थल देखें',
          links: [
            {
              id: 'weddings',
              label: 'विवाह',
              path: '/celebrations/weddings',
              description: 'संपूर्ण विवाह योजना, समारोह स्थल और अतिथि सत्कार।',
            },
            {
              id: 'wedding-lawn',
              label: 'वेडिंग लॉन',
              path: '/celebrations/wedding-lawn',
              description: 'भव्य शाम के रिसेप्शन के लिए विशाल और सजे हुए उद्यान लॉन।',
            },
            {
              id: 'special-events',
              label: 'विशेष आयोजन',
              path: '/celebrations/special-events',
              description: 'वर्षगांठ, कॉर्पोरेट मीटिंग और निजी सांस्कृतिक आयोजन।',
            },
          ],
        },
      },
      {
        id: 'experiences',
        label: 'अनुभव',
        path: '/experiences',
        megaMenu: {
          kicker: 'जीवनशैली',
          title: 'अनुभव',
          description:
            'क्षेत्रीय व्यंजन, शांत परिसर, आधुनिक सुविधाएँ और रिज़ॉर्ट की चुनिंदा झलकियाँ।',
          overviewLabel: 'सभी अनुभव देखें',
          links: [
            {
              id: 'dining',
              label: 'भोजन व्यवस्था',
              path: '/experiences/dining',
              description: 'ताज़ा मौसमी व्यंजन, प्रामाणिक स्वाद और आंगन में भोजन।',
            },
            {
              id: 'facilities',
              label: 'सुविधाएँ',
              path: '/experiences/facilities',
              description: 'हरित मार्ग, पार्किंग, आयोजन सहायता और अतिथि सेवाएँ।',
            },
            {
              id: 'gallery',
              label: 'गैलरी',
              path: '/experiences/gallery',
              description: 'हमारे उद्यान, कमरों और भव्य आयोजनों की तस्वीरें।',
            },
          ],
        },
      },
      { id: 'contact', label: 'संपर्क', path: '/contact' },
    ],
    routeDescriptions: {
      '/': {
        title: 'होम',
        note: 'मुख्य पृष्ठ दृश्य। मौजूदा हीरो सेक्शन और सामग्री इस हेडर के नीचे यथावत रहती है।',
      },
      '/about': {
        title: 'हमारे बारे में',
        note: 'धनबाद स्थित हेरिटेज गार्डन रिज़ॉर्ट की विरासत और आतिथ्य परंपरा।',
      },
      '/stay': {
        title: 'ठहराव',
        note: 'शांत उद्यानों के बीच शानदार आवास का परिचय।',
      },
      '/stay/rooms-suites': {
        title: 'कमरे और सुइट्स',
        parent: 'ठहराव',
        note: 'विभिन्न कमरे, सुइट श्रेणियाँ और उपलब्धता।',
      },
      '/stay/room-details': {
        title: 'कमरे का विवरण',
        parent: 'ठहराव',
        note: 'कक्ष की विशिष्टताएँ, सुविधाएँ और उद्यान दृश्य।',
      },
      '/celebrations': {
        title: 'समारोह',
        note: 'भव्य आयोजन स्थल और समर्पित आतिथ्य सेवाएँ।',
      },
      '/celebrations/weddings': {
        title: 'विवाह',
        parent: 'समारोह',
        note: 'संपूर्ण विवाह सत्कार और पारंपरिक समारोह स्थल।',
      },
      '/celebrations/wedding-lawn': {
        title: 'वेडिंग लॉन',
        parent: 'समारोह',
        note: 'भव्य रिसेप्शन के लिए विशाल हरा-भरा लॉन।',
      },
      '/celebrations/special-events': {
        title: 'विशेष आयोजन',
        parent: 'समारोह',
        note: 'निजी उत्सव, पारिवारिक भोज और कार्यकारी बैठकें।',
      },
      '/experiences': {
        title: 'अनुभव',
        note: 'डाइनिंग, परिसर की सुविधाएँ और फोटोग्राफी झलकियाँ।',
      },
      '/experiences/dining': {
        title: 'भोजन व्यवस्था',
        parent: 'अनुभव',
        note: 'क्षेत्रीय और मौसमी व्यंजनों का सुरुचिपूर्ण अनुभव।',
      },
      '/experiences/facilities': {
        title: 'सुविधाएँ',
        parent: 'अनुभव',
        note: 'अतिथि सेवाएँ और आयोजन संबंधी सुविधाएँ।',
      },
      '/experiences/gallery': {
        title: 'गैलरी',
        parent: 'अनुभव',
        note: 'परिसर, आवास और समारोहों का दृश्य संग्रह।',
      },
      '/contact': {
        title: 'संपर्क',
        note: 'धनबाद, झारखंड में सीधे कॉल, व्हाट्सएप और मार्ग निर्देश।',
      },
    },
  },
};

export function isNavItemActive(item: NavItem, currentPath: string): boolean {
  if (item.path === '/') {
    return currentPath === '/';
  }
  return currentPath === item.path || currentPath.startsWith(`${item.path}/`);
}
