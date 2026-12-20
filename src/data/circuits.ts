export interface CircuitAccent {
  name: string;
  base: string;
  tint: string;
  pill: string;
  deep: string;
}

export interface IndiaCircuit {
  id: string;
  edition: string;
  code: string;
  stateId: string;
  name: string;
  region: string;
  tagline: string;
  description: string;
  coordinates: string;
  altitudeMeters: number;
  passAllocation: number;
  seasonWindow: string;
  curatorNote: string;
  image: string;
  imageAlt: string;
  /** Exact SVG coordinates inside @svg-maps/india viewBox "0 0 612 696" */
  mapPoint: { x: number; y: number };
  highlights: string[];
  accent: CircuitAccent;
}

export interface BeaconNode {
  id: string;
  name: string;
  code: string;
  stateId: string;
  region: string;
  mapPoint: { x: number; y: number };
  phase: "Edition 02";
}

export const INDIA_CIRCUITS: IndiaCircuit[] = [
  {
    id: "udaipur",
    edition: "01",
    code: "UDR",
    stateId: "rj",
    name: "Udaipur",
    region: "Mewar · Rajasthan",
    tagline: "Marble Palaces & Dawn Shikaras",
    description:
      "Private pre-dawn crossings across Lake Pichola, candlelit courtyard recitals inside 18th-century marble pavilions, and chauffeur-curated heritage passes.",
    coordinates: "24.5854° N · 73.7125° E",
    altitudeMeters: 598,
    passAllocation: 120,
    seasonWindow: "OCT — MAR",
    curatorNote:
      "Includes private royal boat pier embarkation & lakeside tea salon.",
    image: "/images/udaipur.jpg",
    imageAlt:
      "White marble Lake Palace in Udaipur at dawn with a crimson silk draped wooden shikara boat",
    mapPoint: { x: 118, y: 302 },
    highlights: [
      "Private Dawn Lake Crossing",
      "City Palace Archive Access",
      "Bespoke Mewar Dining",
    ],
    accent: {
      name: "Royal Saffron",
      base: "#E88B00",
      tint: "#FDF5E8",
      pill: "#FAE8CD",
      deep: "#8E5605",
    },
  },
  {
    id: "ladakh",
    edition: "02",
    code: "IXL",
    stateId: "jk",
    name: "Leh-Ladakh",
    region: "Trans-Himalaya · Ladakh",
    tagline: "High-Altitude Monasteries & Silence",
    description:
      "Oxygenated luxury transit over Khardung La, sunrise chanting access at cliffside gompas, and stargazing camps calibrated for crystal-clear Himalayan nights.",
    coordinates: "34.1526° N · 77.5771° E",
    altitudeMeters: 3524,
    passAllocation: 80,
    seasonWindow: "MAY — SEP",
    curatorNote:
      "Includes acclimatization concierge & private monastery courtyard entry.",
    image: "/images/ladakh.jpg",
    imageAlt:
      "Whitewashed Tibetan Buddhist monastery perched on a rugged Himalayan ridge in Leh-Ladakh with crimson prayer flags",
    mapPoint: { x: 196, y: 74 },
    highlights: [
      "Hemis Dawn Chanting Pass",
      "Pangong Private Ridge",
      "High-Altitude Concierge",
    ],
    accent: {
      name: "Glacier Cobalt",
      base: "#1D4ED8",
      tint: "#EBEFFB",
      pill: "#D2DCF7",
      deep: "#183282",
    },
  },
  {
    id: "kerala",
    edition: "03",
    code: "COK",
    stateId: "kl",
    name: "Alleppey",
    region: "Malabar Coast · Kerala",
    tagline: "Mirror Backwaters & Teak Kettuvallams",
    description:
      "Architectural timber houseboats stripped of clutter—featuring linen decks, spice-route tasting menus, and silent glide routes through mist-veiled canals.",
    coordinates: "09.4981° N · 76.3388° E",
    altitudeMeters: 12,
    passAllocation: 100,
    seasonWindow: "NOV — FEB",
    curatorNote:
      "Includes private Ayurvedic pavilion & twilight canoe detour.",
    image: "/images/kerala.jpg",
    imageAlt:
      "Minimalist white and teak luxury houseboat with crimson silk awning gliding across misty Alleppey backwaters",
    mapPoint: { x: 171, y: 630 },
    highlights: [
      "Private Teak Kettuvallam",
      "Malabar Chef-in-Residence",
      "Sunrise Canal Embarkation",
    ],
    accent: {
      name: "Malabar Emerald",
      base: "#0D7C66",
      tint: "#E9F3F1",
      pill: "#CFE5E1",
      deep: "#0F4D40",
    },
  },
  {
    id: "jaipur",
    edition: "04",
    code: "JAI",
    stateId: "rj",
    name: "Jaipur",
    region: "Amber & Abhaneri · Rajasthan",
    tagline: "Sacred Geometry & Golden Hour Stepwells",
    description:
      "After-hours architectural access to monumental stepwells and astronomical observatories, paired with private artisan atelier visits across the Pink City.",
    coordinates: "26.9124° N · 75.7873° E",
    altitudeMeters: 431,
    passAllocation: 140,
    seasonWindow: "OCT — MAR",
    curatorNote:
      "Includes private twilight entry at Abhaneri & Jantar Mantar curation.",
    image: "/images/rajasthan.jpg",
    imageAlt:
      "Monumental geometric pale stone Rajasthan stepwell sliced by sunlight with a traveler in a crimson coat",
    mapPoint: { x: 158, y: 249 },
    highlights: [
      "Stepwell Golden Hour Pass",
      "Royal Atelier Studio Visit",
      "Private Heritage Rail",
    ],
    accent: {
      name: "Jaipur Terracotta",
      base: "#D95D39",
      tint: "#FCF0ED",
      pill: "#F7DFD8",
      deep: "#853B26",
    },
  },
];

export const SECONDARY_BEACONS: BeaconNode[] = [
  {
    id: "varanasi",
    name: "Varanasi",
    code: "VNS",
    stateId: "up",
    region: "Kashi Ghats",
    mapPoint: { x: 303, y: 284 },
    phase: "Edition 02",
  },
  {
    id: "shillong",
    name: "Meghalaya",
    code: "SHL",
    stateId: "ml",
    region: "Khasi Hills",
    mapPoint: { x: 484, y: 282 },
    phase: "Edition 02",
  },
  {
    id: "hampi",
    name: "Hampi",
    code: "HBX",
    stateId: "ka",
    region: "Vijayanagara",
    mapPoint: { x: 172, y: 506 },
    phase: "Edition 02",
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    code: "IXB",
    stateId: "wb",
    region: "Eastern Himalaya",
    mapPoint: { x: 410, y: 248 },
    phase: "Edition 02",
  },
];
