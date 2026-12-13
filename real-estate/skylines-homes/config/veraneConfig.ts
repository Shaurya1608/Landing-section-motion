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
  heroPlateUrl:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261119_114206_b326116b-1b08-4b0a-95c7-e0b20c6986ee.png&w=2048&q=85',
  heroVideoUrl:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261119_131845_acb065cd-9dea-4e18-8f20-1d2634228a92.mp4',
  roomPlateUrl:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261119_114205_7235737c-137f-49d3-b967-ff0d65b5c4d3.png&w=2048&q=85',
  houseSheetUrl:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261119_114207_afc537ef-59b8-44f3-bea8-6e64ae6af08f.png&w=1400&q=85',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#story', active: true },
  { label: 'About Us', href: '#story', active: false },
  { label: 'Property List', href: '#story', active: false },
  { label: 'Contact Us', href: '#story', active: false },
];

export const HERO_PARAGRAPH_LINES = [
  'Discover remarkable homes and towers set over a calm lit harbor,',
  'from quiet garden villas to lofty sky suites with sweeping views. A',
  'calm advisor guides you from the very first visit to the final',
  'key, so you find the place that fits.',
];

export const PROPERTY_CARDS: PropertyCardItem[] = [
  {
    id: 'card0',
    quadrantClass: 'q0',
    title: 'Lumen Gardens',
    subtitle: 'Soft Modern Retreats',
    price: '$412,000',
    beds: 3,
    baths: 2,
    area: '180 m²',
  },
  {
    id: 'card1',
    quadrantClass: 'q1',
    title: 'Maple Terrace',
    subtitle: 'Classic Family House',
    price: '$528,000',
    beds: 4,
    baths: 3,
    area: '240 m²',
  },
  {
    id: 'card2',
    quadrantClass: 'q2',
    title: 'Cedar Hollows',
    subtitle: 'Timber Glass Cottage',
    price: '$365,000',
    beds: 2,
    baths: 2,
    area: '150 m²',
  },
  {
    id: 'card3',
    quadrantClass: 'q3',
    title: 'Rosewood Lane',
    subtitle: 'Twilight Stone Manor',
    price: '$486,000',
    beds: 4,
    baths: 3,
    area: '260 m²',
  },
];
