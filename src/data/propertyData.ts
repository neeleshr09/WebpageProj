export interface TourStop {
  id: number;
  zone: string;
  title: string;
  shortLabel: string;
  desc: string;
  img: string;
  alt: string;
}

export interface SpecItem {
  label: string;
  value: string;
  accent?: boolean;
  tabular?: boolean;
}

export interface HighlightItem {
  icon: string;
  title: string;
  desc: string;
  tabular?: boolean;
}

export interface AdvantageItem {
  icon: string;
  eyebrow: string;
  title: string;
  desc: string;
  accent?: boolean;
}

export type AmenityCategory = 'all' | 'clubhouse' | 'sports' | 'eco';

export interface AmenityItem {
  category: Exclude<AmenityCategory, 'all'>;
  icon: string;
  title: string;
  desc: string;
  accent?: boolean;
}

export interface NearbyPlace {
  icon: string;
  title: string;
  subtitle: string;
  time: string;
  accent?: boolean;
}

export interface VisitSlot {
  value: string;
  label: string;
}

export const HERO_IMAGE = '/assets/aistudio/IMG_0028_96decbf0.jpeg';
export const HERO_IMAGE_ALT =
  'Panoramic aerial view of Ramky One Kosmos towers, clubhouse, tennis court, and green boulder landscape in Nallagandla';

export const UNIT_SPECS: SpecItem[] = [
  { label: 'Super Built-Up', value: '1,245 sq.ft', tabular: true },
  { label: 'Orientation', value: 'West Facing', accent: true },
  { label: 'Block & Type', value: 'Tower A · 2 BHK' },
  { label: 'Possession', value: 'Ready · Zero GST' },
];

export const TOUR_STOPS: TourStop[] = [
  {
    id: 1,
    zone: 'Living & Dining',
    title: '01 · Expansive Living & Dining Hall',
    shortLabel: '01 Hall',
    desc: 'Glossy cream vitrified flooring flows from the main foyer straight to the wide sliding balcony doors, bringing in bright natural daylight.',
    img: '/assets/aistudio/IMG_0019_2dd30043.jpeg',
    alt: 'Sunlit living and dining hall opening onto the balcony',
  },
  {
    id: 2,
    zone: 'Living Room',
    title: '02 · Lounge & Entertainment Wall',
    shortLabel: '02 Lounge',
    desc: 'Spacious L-shaped seating zone with dedicated marble-finish TV console, side window ventilation, and clean recessed electrical points.',
    img: '/assets/aistudio/IMG_0018_c0c8d3a0.jpeg',
    alt: 'Living room seating and TV console area',
  },
  {
    id: 3,
    zone: 'Dining & Foyer',
    title: '03 · Pooja Nook & Bedroom Corridor',
    shortLabel: '03 Dining',
    desc: 'Dedicated pooja cabinet niche right beside the sliding balcony doors, with private entryways to both bedrooms.',
    img: '/assets/aistudio/IMG_0021_a1b6ab2a.jpeg',
    alt: 'Dining space with pooja cabinet and balcony doors',
  },
  {
    id: 4,
    zone: 'Modular Kitchen',
    title: '04 · Sage-Green Modular Kitchen',
    shortLabel: '04 Kitchen',
    desc: 'L-shaped black granite countertop, Faber chimney, sage-green lower drawers, cream overhead lofts, and wide ventilation window.',
    img: '/assets/aistudio/IMG_0023_fc9f70bf.jpeg',
    alt: 'Modular kitchen with sage green cabinets and black granite counter',
  },
  {
    id: 5,
    zone: 'Utility Balcony',
    title: '05 · Covered Utility & Washing Area',
    shortLabel: '05 Utility',
    desc: 'Dedicated utility balcony off the kitchen with full safety pigeon netting, washing machine plumbing, and ceiling drying lines.',
    img: '/assets/aistudio/IMG_0024_6e12b2d2.jpeg',
    alt: 'Utility balcony with safety net and washing machine space',
  },
  {
    id: 6,
    zone: 'Master Suite',
    title: '06 · Master Bedroom & Walnut Wardrobe',
    shortLabel: '06 Master',
    desc: 'Full-height dark walnut and cream sliding wardrobe with overhead loft storage, built-in dressing mirror, and queen bed space.',
    img: '/assets/aistudio/IMG_0020_0dab6bb1.jpeg',
    alt: 'Master bedroom with sliding wardrobe and dresser',
  },
  {
    id: 7,
    zone: 'Second Bedroom',
    title: '07 · Bedroom 2 with Bay-Window Seat',
    shortLabel: '07 Study',
    desc: 'Ideal guest room or home office featuring custom grey-wood storage lofts, a cushioned bay-window seat overlooking greenery, and study desk.',
    img: '/assets/aistudio/IMG_0025_bca9ef94.jpeg',
    alt: 'Second bedroom with bay window seating and loft storage',
  },
  {
    id: 8,
    zone: 'Dining Vanity',
    title: '08 · Marble-Finish Wash Basin Vanity',
    shortLabel: '08 Vanity',
    desc: 'Conveniently placed outside the dining area with black granite counter, ceramic vessel sink, and closed under-counter storage.',
    img: '/assets/aistudio/IMG_0022_9310c73e.jpeg',
    alt: 'Wash basin vanity with marble finish cabinet',
  },
  {
    id: 9,
    zone: 'Bathroom',
    title: '09 · Attached Modern Bathroom',
    shortLabel: '09 Bath',
    desc: 'Full-height patterned wall tiles, anti-skid slate-grey floor tiles, Western commode, and ventilated frosted window.',
    img: '/assets/aistudio/IMG_0027_6faac740.jpeg',
    alt: 'Modern bathroom with tiled walls and Western commode',
  },
  {
    id: 10,
    zone: 'Main Gate',
    title: '10 · Grand Ramky One Kosmos Entrance',
    shortLabel: '10 Gate',
    desc: 'Gated main entrance with boom barriers, 24×7 security kiosk, and the landmark illuminated Ramky One Kosmos tower facade.',
    img: '/assets/aistudio/IMG_0035_68f77a87.jpeg',
    alt: 'Ramky One Kosmos main entrance gate and residential tower facade',
  },
  {
    id: 11,
    zone: 'Aerial Campus',
    title: '11 · Panoramic Aerial Campus View',
    shortLabel: '11 Aerial',
    desc: "Full bird's-eye view of Ramky One Kosmos towers, clubhouse, tennis court, and preserved green boulder landscape.",
    img: '/assets/aistudio/IMG_0028_96decbf0.jpeg',
    alt: 'Panoramic aerial view of Ramky One Kosmos towers, clubhouse, and green boulder landscape',
  },
  {
    id: 12,
    zone: 'Solar & Towers',
    title: '12 · Towers & 500 kW Rooftop Solar',
    shortLabel: '12 Solar',
    desc: 'Daytime view across the residential towers, rooftop solar arrays, internal driveway, and mature tree canopy.',
    img: '/assets/aistudio/IMG_0030_541687d7.jpeg',
    alt: 'Daytime view of Ramky One Kosmos residential towers with rooftop solar panels',
  },
  {
    id: 13,
    zone: 'Clubhouse',
    title: '13 · Indoor Games & Recreation Lounge',
    shortLabel: '13 Games',
    desc: 'Bright glass-walled clubhouse games room equipped with foosball tables and carrom boards.',
    img: '/assets/aistudio/IMG_0031_e9fc958f.jpeg',
    alt: 'Bright indoor clubhouse games room with foosball and carrom tables',
  },
  {
    id: 14,
    zone: 'Fitness Center',
    title: '14 · Clubhouse Cardio & Fitness Gym',
    shortLabel: '14 Gym',
    desc: 'Well-lit cardio gym with elliptical and cycling equipment and floor-to-ceiling windows overlooking the Nallagandla greenery.',
    img: '/assets/aistudio/IMG_0032_19c018d9.jpeg',
    alt: 'Clubhouse cardio gym overlooking Nallagandla skyline and greenery',
  },
  {
    id: 15,
    zone: 'Evening Walk',
    title: '15 · Illuminated Pergola Seating Court',
    shortLabel: '15 Pergola',
    desc: 'Lit evening pergola seating along the landscaped pedestrian walkway for relaxed community gatherings.',
    img: '/assets/aistudio/IMG_0033_911f098d.jpeg',
    alt: 'Illuminated evening pergola seating court along landscaped walkway',
  },
  {
    id: 16,
    zone: 'Outdoor Sports',
    title: '16 · Floodlit Tennis Court',
    shortLabel: '16 Tennis',
    desc: 'Full-size outdoor tennis court with high-mast floodlights for evening and night matches.',
    img: '/assets/aistudio/IMG_0034_6ec6bcb6.jpeg',
    alt: 'Floodlit outdoor tennis court at night with residents playing',
  },
  {
    id: 17,
    zone: 'Podium & Nature',
    title: '17 · Podium Walkway & Boulder Rockery',
    shortLabel: '17 Rockery',
    desc: 'Festive evening lighting along the clubhouse podium walkway and natural Deccan boulder rockery.',
    img: '/assets/aistudio/IMG_0036_e3788fc7.jpeg',
    alt: 'Evening lighting along clubhouse podium walkway and natural Deccan boulder rockery',
  },
  {
    id: 18,
    zone: 'Multi-Sport Turf',
    title: '18 · Box Cricket & Turf Net',
    shortLabel: '18 Cricket',
    desc: 'Enclosed box cricket and multi-sport turf net ready for weekend matches.',
    img: '/assets/aistudio/IMG_0037_2b4aa2eb.jpeg',
    alt: 'Box cricket and multi-sport turf net with stumps and bats',
  },
  {
    id: 19,
    zone: 'Community Avenue',
    title: '19 · Moonlit Internal Avenue',
    shortLabel: '19 Avenue',
    desc: 'Vehicle-free internal avenue lined with manicured hedges and trees for peaceful evening walks.',
    img: '/assets/aistudio/IMG_0038_b088d365.jpeg',
    alt: 'Moonlit evening internal avenue with residents strolling past manicured hedges',
  },
];

export const FLAT_HIGHLIGHTS: HighlightItem[] = [
  {
    icon: 'countertops',
    title: 'Modular Kitchen & Chimney',
    desc: 'Sage-green lower drawers, cream overhead lofts, black granite counter, Faber chimney, and netted utility balcony.',
  },
  {
    icon: 'bed',
    title: 'Full Wardrobes & Bay Seat',
    desc: 'Walnut sliding wardrobe with dresser in the master suite plus custom storage and bay-window seating in bedroom 2.',
  },
  {
    icon: 'park',
    title: '75% Open Space · 15 Acres',
    desc: 'Mature central park, vehicle-free podium walkways, and 1,600+ happy families residing with clear OC & GHMC title.',
    tabular: true,
  },
  {
    icon: 'bolt',
    title: '100% Backup & MyGate',
    desc: 'Full DG power backup, Tower A glass-door lift lobby, CCTV perimeter, and 3-tier MyGate RFID security.',
  },
];

export const BUYER_ADVANTAGES: AdvantageItem[] = [
  {
    icon: 'savings',
    eyebrow: 'Zero GST Advantage',
    title: 'Save 5% GST & Move In Today',
    desc: 'Unlike under-construction towers, this ready-to-move West-facing 2BHK flat carries zero GST and lets you move in or rent from day one.',
    accent: true,
  },
  {
    icon: 'trending_up',
    eyebrow: 'High Rental Demand',
    title: '₹38K–₹44K Monthly Rental Yield',
    desc: '14 minutes from Financial District & Wipro Circle—making spacious 1,245 sq.ft 2 BHK units the fastest-leased category in Nallagandla.',
  },
];

export const AMENITY_FILTERS: { id: AmenityCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'clubhouse', label: 'Clubhouse' },
  { id: 'sports', label: 'Sports & Parks' },
  { id: 'eco', label: 'Campus & Eco' },
];

export const AMENITIES: AmenityItem[] = [
  {
    category: 'clubhouse',
    icon: 'pool',
    title: "Swimming Pool & Kids' Splash",
    desc: 'Deck loungers, changing rooms, and poolside pergola.',
  },
  {
    category: 'clubhouse',
    icon: 'fitness_center',
    title: 'AC Gym, Yoga & Multipurpose Hall',
    desc: 'Multi-level clubhouse for fitness, indoor games, and events.',
  },
  {
    category: 'sports',
    icon: 'sports_tennis',
    title: 'Tennis, Badminton & Half-Court',
    desc: 'Floodlit outdoor courts plus indoor wooden badminton bays.',
  },
  {
    category: 'sports',
    icon: 'directions_run',
    title: '1.2 km Jogging Track & Parks',
    desc: "Shaded podium walkways, amphitheatre, and kids' play zones.",
  },
  {
    category: 'eco',
    icon: 'solar_power',
    title: '500 kW Solar & EV Charging',
    desc: 'Rooftop solar across all blocks + rainwater harvesting pits.',
    accent: true,
  },
  {
    category: 'eco',
    icon: 'local_grocery_store',
    title: 'In-Campus Grocery Store',
    desc: 'Daily essentials and fresh groceries inside the gate.',
  },
  {
    category: 'eco',
    icon: 'child_care',
    title: 'Ingenium Preschool & Daycare',
    desc: 'On-campus early learning school and full-day childcare inside the society.',
  },
];

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    icon: 'local_hospital',
    title: 'Citizens Specialty Hospital',
    subtitle: 'Multi-specialty care · Nallagandla',
    time: '4 min',
  },
  {
    icon: 'school',
    title: 'Sancta Maria & Epistemo Schools',
    subtitle: 'IB, Cambridge & CBSE campuses',
    time: '5 min',
  },
  {
    icon: 'train',
    title: 'Lingampally MMTS & Aparna Mall',
    subtitle: 'Rail transit, multiplex & retail',
    time: '6 min',
  },
  {
    icon: 'apartment',
    title: 'Financial District & Wipro Circle',
    subtitle: 'ORR Exit 2 & IT campuses',
    time: '14 min',
    accent: true,
  },
];

export const MARKET_STATS = [
  { value: '₹10,955', label: 'Avg / sq.ft', highlight: false },
  { value: '+24.6%', label: '3-Yr Growth', highlight: true },
  { value: '4.5%', label: 'Rental Yield', highlight: false },
];

export const VISIT_SLOTS: VisitSlot[] = [
  { value: 'weekend', label: 'This Saturday / Sunday (10 AM – 6 PM)' },
  { value: 'weekday-morning', label: 'Weekday Morning (10 AM – 1 PM)' },
  { value: 'weekday-evening', label: 'Weekday Evening (4 PM – 6:30 PM)' },
];
