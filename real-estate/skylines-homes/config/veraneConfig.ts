export interface PropertyCardItem {
  id: string;
  quadrantClass: 'q0' | 'q1' | 'q2' | 'q3';
  title: string;
  subtitle: string;
  price: string;
  beds: number;
  baths: number;
  area: string;
}

export const VERANE_ASSETS = {
  heroPlateUrl: '/images/hero-plate.jpg',
  heroVideoUrl: '',
  roomPlateUrl: '/images/room-plate.jpg',
  houseSheetUrl: '/images/house-sheet.jpg',
};

export const NAV_LINKS = [
  { label: 'Residences', href: '#story', active: true },
  { label: 'Collection', href: '#collection', active: false },
  { label: 'Advisory', href: '#advisory', active: false },
  { label: 'Inquire', href: '#inquire', active: false },
];

export const HERO_PARAGRAPH_LINES = [
  'Curated architectural residences perched above the harbor,',
  'from cantilevered cliff villas to glass-crowned sky suites.',
  'A dedicated private advisor guides every step from first',
  'private viewing to final handover.',
];

export interface FeaturedListing {
  id: string;
  title: string;
  location: string;
  category: 'Waterfront' | 'Sky Suites' | 'Estates';
  badge: string;
  price: string;
  priceNum: number;
  beds: number;
  baths: number;
  area: string;
  yearBuilt: string;
  exposure: string;
  imageType: 'sheet' | 'full';
  imageSrc: string;
  quadrantClass?: 'q0' | 'q1' | 'q2' | 'q3';
  highlight: string;
  features: string[];
}

export const FEATURED_LISTINGS: FeaturedListing[] = [
  {
    id: 'horizon-penthouse-58',
    title: 'The Horizon Crown Penthouse',
    location: 'Aurelia Tower · Floor 58',
    category: 'Sky Suites',
    badge: 'Flagship Penthouse',
    price: '$9,200,000',
    priceNum: 9200000,
    beds: 4,
    baths: 5,
    area: '560 m²',
    yearBuilt: '2026',
    exposure: '360° Harbor & Sunset',
    imageType: 'full',
    imageSrc: '/images/hero-plate.jpg',
    highlight: 'Full-floor glass-crowned residence with private elevator lobby, double-height salon, and wraparound sky terrace.',
    features: ['Private Keyed Elevator', '14m Heated Sky Terrace', 'Temperature-Controlled Wine Vault', '24/7 Harbor Concierge'],
  },
  {
    id: 'aurelia-cliffside',
    title: 'Aurelia Cliffside Villa',
    location: 'Marina Point · Oceanfront',
    category: 'Waterfront',
    badge: 'Exclusive',
    price: '$4,850,000',
    priceNum: 4850000,
    beds: 4,
    baths: 5,
    area: '420 m²',
    yearBuilt: '2025',
    exposure: 'West Ocean Horizon',
    imageType: 'sheet',
    imageSrc: '/images/house-sheet.jpg',
    quadrantClass: 'q0',
    highlight: 'Cantilevered architectural concrete villa with suspended glass infinity pool and direct private cove stairs.',
    features: ['Suspended Infinity Pool', 'Private Cove Access', 'Floor-to-Ceiling Acoustic Glass', 'Subterranean 3-Car Gallery'],
  },
  {
    id: 'solis-courtyard',
    title: 'Solis Travertine Residence',
    location: 'Belvedere Hills · West',
    category: 'Estates',
    badge: 'New Listing',
    price: '$3,420,000',
    priceNum: 3420000,
    beds: 4,
    baths: 4,
    area: '365 m²',
    yearBuilt: '2025',
    exposure: 'South-West Garden',
    imageType: 'sheet',
    imageSrc: '/images/house-sheet.jpg',
    quadrantClass: 'q1',
    highlight: 'Honed Roman travertine slabs, dark bronze window frames, and a secluded courtyard of century-old olive trees.',
    features: ['Roman Travertine Facade', 'Private Olive Courtyard', 'Chef Scullery & Tasting Bar', 'Smart Climate & Lighting'],
  },
  {
    id: 'kuro-waterfront',
    title: 'Kuro Harbor Pavilion',
    location: 'North Bay · Private Dock',
    category: 'Waterfront',
    badge: 'Waterfront',
    price: '$2,980,000',
    priceNum: 2980000,
    beds: 3,
    baths: 3,
    area: '290 m²',
    yearBuilt: '2024',
    exposure: 'Calm Bayfront',
    imageType: 'sheet',
    imageSrc: '/images/house-sheet.jpg',
    quadrantClass: 'q2',
    highlight: 'Charred cedar and low-iron glass sanctuary floating over calm bay waters with a private deep-water yacht berth.',
    features: ['Private 18m Yacht Berth', 'Shou Sugi Ban Cedar', 'Waterfront Cedar Sauna', 'Cantilevered Dining Deck'],
  },
  {
    id: 'vespera-ridge',
    title: 'Vespera Terraced Estate',
    location: 'Highland Crest · South',
    category: 'Estates',
    badge: 'Off-Market',
    price: '$5,650,000',
    priceNum: 5650000,
    beds: 5,
    baths: 6,
    area: '510 m²',
    yearBuilt: '2026',
    exposure: 'Panoramic Ridge',
    imageType: 'sheet',
    imageSrc: '/images/house-sheet.jpg',
    quadrantClass: 'q3',
    highlight: 'Three-tier limestone hillside estate with illuminated stone terraces, private guest pavilion, and screening room.',
    features: ['Three-Tier Limestone Gardens', 'Detached Guest Pavilion', 'Private Cinema & Spa', 'Gated Estate Drive'],
  },
];

export const ADVISORY_STATS = [
  { value: '$2.4B+', label: 'Closed Luxury Volume' },
  { value: '140+', label: 'Architectural Estates Sold' },
  { value: '18', label: 'Dedicated Private Advisors' },
  { value: '98%', label: 'Discreet Off-Market Match' },
];

export const ADVISORY_PILLARS = [
  {
    num: '01',
    title: 'Off-Market Acquisition',
    body: 'Direct access to private waterfront villas and full-floor penthouses never listed on public portals.',
  },
  {
    num: '02',
    title: 'Architectural Due Diligence',
    body: 'In-house structural, lighting, and provenance evaluation alongside leading coastal architects.',
  },
  {
    num: '03',
    title: 'Bespoke Closing & Handover',
    body: 'Confidential legal coordination, cross-border escrow, and white-glove residence readiness.',
  },
];

export const PROPERTY_CARDS: PropertyCardItem[] = [
  {
    id: 'card0',
    quadrantClass: 'q0',
    title: 'Aurelia Cliffside',
    subtitle: 'Cantilevered Glass Villa',
    price: '$1,420,000',
    beds: 4,
    baths: 3,
    area: '310 m²',
  },
  {
    id: 'card1',
    quadrantClass: 'q1',
    title: 'Solis Courtyard',
    subtitle: 'Travertine & Bronze Residence',
    price: '$1,180,000',
    beds: 4,
    baths: 3,
    area: '275 m²',
  },
  {
    id: 'card2',
    quadrantClass: 'q2',
    title: 'Kuro Waterfront',
    subtitle: 'Cedar Harbor Pavilion',
    price: '$960,000',
    beds: 3,
    baths: 2,
    area: '215 m²',
  },
  {
    id: 'card3',
    quadrantClass: 'q3',
    title: 'Vespera Ridge',
    subtitle: 'Terraced Limestone Estate',
    price: '$1,650,000',
    beds: 5,
    baths: 4,
    area: '380 m²',
  },
];
