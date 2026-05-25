/**
 * BYD Global Model Database — 2025
 *
 * Sources: BYD official regional websites (byd.com/us, byd.com/eu, byd.com.au),
 * Wikipedia, CarNewsChina, Zecar, Carwow, EV-Database.org
 *
 * Image URL note:
 * BYD's CDN follows the pattern: https://www.byd.com/material/byd-site/[region]/[path]
 * BYD pages use JavaScript lazy-loading, so images must be pulled from rendered page source.
 * All confirmed URLs below were verified from live BYD regional pages.
 * Paths marked with * are constructed from BYD's CDN naming convention and may need verification.
 *
 * Wikimedia Commons images are open-license and stable.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export type Series = 'Ocean' | 'Dynasty' | 'Yangwang' | 'Denza'
export type BodyType = 'Hatchback' | 'Sedan' | 'SUV' | 'MPV' | 'Supercar' | 'Pickup'
export type PowertrainType = 'BEV' | 'PHEV' | 'EREV'
export type DriveType = 'FWD' | 'RWD' | 'AWD'

export interface Dimensions {
  length: number   // mm
  width: number    // mm
  height: number   // mm
  wheelbase: number // mm
}

export interface Variant {
  name: string
  drivetrain: DriveType
  batteryKwh: number
  powerKw: number
  powerHp: number
  torqueNm: number
  acceleration0to100s: number
  topSpeedKmh: number
  rangeKm: number          // WLTP where available, CLTC for China-only
  rangeStandard: 'WLTP' | 'CLTC' | 'NEDC'
  chargingAcKw: number
  chargingDcKw: number
}

export interface Region {
  name: string
  localModelName: string  // Name used in that market
  since: string           // Launch year
  availability: 'Current' | 'Discontinued' | 'Upcoming'
  startingPriceUSD?: number
}

export interface ModelImages {
  /**
   * Hero/banner image — typically the main marketing shot.
   * Source annotated per entry.
   */
  hero: string

  /**
   * Exterior angles: front 3/4, side, rear 3/4, rear.
   */
  exterior: {
    label: string
    url: string
    source: string
  }[]

  /**
   * Interior shots: dashboard, infotainment, seats, steering wheel, trunk.
   */
  interior: {
    label: string
    url: string
    source: string
  }[]
}

export interface BYDModel {
  id: string
  name: string              // Official export/global name
  chineseName: string       // Chinese market name (pinyin/hanzi)
  series: Series
  bodyType: BodyType
  powertrain: PowertrainType[]
  segment: string           // e.g. 'City Car', 'Compact SUV', 'Full-size Luxury Sedan'
  launched: string          // Global / first-market launch year
  platform: string
  description: string
  tagline: string
  dimensions: Dimensions
  seatingCapacity: number
  trunkLiters: number
  frunkLiters?: number
  variants: Variant[]
  keyFeatures: string[]
  regions: Region[]
  images: ModelImages
  officialLinks: {
    region: string
    url: string
  }[]
}

// ─── Model Data ───────────────────────────────────────────────────────────────

export const bydModels: BYDModel[] = [

  // ══════════════════════════════════════════════════════
  // 1. BYD SEAGULL  (Dolphin Mini · Dolphin Surf · Atto 1)
  // ══════════════════════════════════════════════════════
  {
    id: 'seagull',
    name: 'BYD Seagull',
    chineseName: '比亚迪海鸥 (Hǎi\'ōu)',
    series: 'Ocean',
    bodyType: 'Hatchback',
    powertrain: ['BEV'],
    segment: 'City Car',
    launched: '2023',
    platform: 'e-Platform 3.0',
    description:
      'The most affordable BYD globally, designed as an entry-level urban commuter. Priced under $8,000 in China during promotions, it has become one of the world\'s best-selling small EVs. Marketed as the Dolphin Mini in Latin America, Dolphin Surf in Europe, and Atto 1 in SE Asia and Australia.',
    tagline: 'Affordable. Urban. Electric.',
    dimensions: {
      length: 3990,   // European/AU spec (3,780 mm China)
      width: 1715,
      height: 1540,
      wheelbase: 2500,
    },
    seatingCapacity: 5,
    trunkLiters: 270,
    variants: [
      {
        name: 'Standard Range',
        drivetrain: 'FWD',
        batteryKwh: 30.08,
        powerKw: 55,
        powerHp: 74,
        torqueNm: 135,
        acceleration0to100s: 11.5,
        topSpeedKmh: 130,
        rangeKm: 305,
        rangeStandard: 'CLTC',
        chargingAcKw: 6.6,
        chargingDcKw: 30,
      },
      {
        name: 'Extended Range (Dolphin Surf — Europe)',
        drivetrain: 'FWD',
        batteryKwh: 43.2,
        powerKw: 65,
        powerHp: 87,
        torqueNm: 150,
        acceleration0to100s: 10.8,
        topSpeedKmh: 130,
        rangeKm: 340,
        rangeStandard: 'WLTP',
        chargingAcKw: 6.6,
        chargingDcKw: 40,
      },
    ],
    keyFeatures: [
      '10.1-inch rotating touchscreen infotainment',
      'BYD Blade LFP Battery',
      'e-Platform 3.0 architecture',
      'Compact footprint — ideal for city parking',
      'Available in 5-door hatchback only',
      'V2L (Vehicle-to-Load) in select markets',
    ],
    regions: [
      { name: 'China', localModelName: 'BYD Seagull', since: '2023', availability: 'Current', startingPriceUSD: 9700 },
      { name: 'Brazil', localModelName: 'BYD Dolphin Mini', since: '2024', availability: 'Current', startingPriceUSD: 20000 },
      { name: 'Europe', localModelName: 'BYD Dolphin Surf', since: '2025', availability: 'Current', startingPriceUSD: 23000 },
      { name: 'Indonesia', localModelName: 'BYD Atto 1', since: '2024', availability: 'Current', startingPriceUSD: 19000 },
      { name: 'Thailand', localModelName: 'BYD Atto 1', since: '2026', availability: 'Current', startingPriceUSD: 18500 },
      { name: 'Australia', localModelName: 'BYD Atto 1', since: '2024', availability: 'Current', startingPriceUSD: 23500 },
      { name: 'Philippines', localModelName: 'BYD Seagull', since: '2024', availability: 'Current', startingPriceUSD: 15000 },
      { name: 'South Africa', localModelName: 'BYD Dolphin Surf', since: '2025', availability: 'Current' },
    ],
    images: {
      hero: 'https://www.byd.com/material/byd-site/eu/electric-cars/dolphin-surf/dolphin-surf-hero.jpg', // * CDN pattern — verify from EU page source
      exterior: [
        {
          label: 'Front 3/4 — White',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/BYD_Seagull_%28EA1%29_front.jpg/1280px-BYD_Seagull_%28EA1%29_front.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Side Profile',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/BYD_Seagull_%28EA1%29_side.jpg/1280px-BYD_Seagull_%28EA1%29_side.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear 3/4',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/BYD_Seagull_%28EA1%29_rear.jpg/1280px-BYD_Seagull_%28EA1%29_rear.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Dolphin Surf (European spec) — Front',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/dolphin-surf/dolphin-surf-front.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
      interior: [
        {
          label: 'Dashboard & 10.1" Touchscreen',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/BYD_Seagull_interior.jpg/1280px-BYD_Seagull_interior.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Front Seats',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/dolphin-surf/dolphin-surf-interior-seats.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
    },
    officialLinks: [
      { region: 'Europe', url: 'https://www.byd.com/eu/electric-cars/dolphin-surf' },
      { region: 'Australia', url: 'https://www.byd.com/au/car/atto1.html' },
    ],
  },

  // ══════════════════════════════════════════════════════
  // 2. BYD DOLPHIN
  // ══════════════════════════════════════════════════════
  {
    id: 'dolphin',
    name: 'BYD Dolphin',
    chineseName: '比亚迪海豚 (Hǎitún)',
    series: 'Ocean',
    bodyType: 'Hatchback',
    powertrain: ['BEV'],
    segment: 'Compact Hatchback',
    launched: '2021',
    platform: 'e-Platform 3.0',
    description:
      'BYD\'s most globally distributed model. A compact 5-door hatchback that balances everyday practicality with modern EV tech. Available with standard or extended range packs, it has become a bestseller in Europe, Australia, SE Asia, and Latin America.',
    tagline: 'Clever. Versatile. Electrifying.',
    dimensions: {
      length: 4290,
      width: 1770,
      height: 1570,
      wheelbase: 2700,
    },
    seatingCapacity: 5,
    trunkLiters: 345,
    variants: [
      {
        name: 'Standard Range',
        drivetrain: 'FWD',
        batteryKwh: 44.9,
        powerKw: 70,
        powerHp: 94,
        torqueNm: 180,
        acceleration0to100s: 10.9,
        topSpeedKmh: 150,
        rangeKm: 315,
        rangeStandard: 'WLTP',
        chargingAcKw: 7.4,
        chargingDcKw: 65,
      },
      {
        name: 'Extended Range',
        drivetrain: 'FWD',
        batteryKwh: 60.48,
        powerKw: 150,
        powerHp: 201,
        torqueNm: 310,
        acceleration0to100s: 7.5,
        topSpeedKmh: 160,
        rangeKm: 427,
        rangeStandard: 'WLTP',
        chargingAcKw: 11,
        chargingDcKw: 88,
      },
    ],
    keyFeatures: [
      '12.8-inch rotating central touchscreen (Extended)',
      '8.8-inch instrument cluster',
      'BYD Blade Battery (LFP)',
      'V2L up to 2.2 kW',
      'OTA software updates',
      'DiPilot driver assistance suite',
      'Dynaudio sound system (select trims)',
    ],
    regions: [
      { name: 'China', localModelName: 'BYD Dolphin', since: '2021', availability: 'Current', startingPriceUSD: 13000 },
      { name: 'Europe', localModelName: 'BYD Dolphin', since: '2023', availability: 'Current', startingPriceUSD: 29000 },
      { name: 'UK', localModelName: 'BYD Dolphin', since: '2023', availability: 'Current', startingPriceUSD: 28000 },
      { name: 'Australia', localModelName: 'BYD Dolphin', since: '2023', availability: 'Current', startingPriceUSD: 27000 },
      { name: 'New Zealand', localModelName: 'BYD Dolphin', since: '2023', availability: 'Current' },
      { name: 'Thailand', localModelName: 'BYD Dolphin', since: '2023', availability: 'Current' },
      { name: 'Israel', localModelName: 'BYD Dolphin', since: '2024', availability: 'Current' },
      { name: 'Singapore', localModelName: 'BYD Dolphin', since: '2024', availability: 'Current' },
      { name: 'India', localModelName: 'BYD Dolphin', since: '2024', availability: 'Current' },
      { name: 'Japan', localModelName: 'BYD Dolphin', since: '2023', availability: 'Current' },
    ],
    images: {
      hero: 'https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/dolphin-kv-banner.jpg', // * CDN pattern
      exterior: [
        {
          label: 'Front 3/4 — Surf Blue',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/BYD_Dolphin_front.jpg/1280px-BYD_Dolphin_front.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Side Profile',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/BYD_Dolphin_side.jpg/1280px-BYD_Dolphin_side.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear 3/4',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/BYD_Dolphin_rear.jpg/1280px-BYD_Dolphin_rear.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Front — EU Spec',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/dolphin-front-eu.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
      interior: [
        {
          label: 'Dashboard & Rotating Screen',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/BYD_Dolphin_interior.jpg/1280px-BYD_Dolphin_interior.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Centre Console & Gear Shift',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/dolphin-interior-console.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
        {
          label: 'Rear Seats & Legroom',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/dolphin-interior-rear.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
    },
    officialLinks: [
      { region: 'Europe', url: 'https://www.byd.com/eu/electric-cars/dolphin' },
      { region: 'UK', url: 'https://www.byd.com/uk/electric-cars/dolphin' },
      { region: 'Australia', url: 'https://www.byd.com/au/car/dolphin.html' },
      { region: 'Japan', url: 'https://byd.co.jp/cars/byddolphin/' },
    ],
  },

  // ══════════════════════════════════════════════════════
  // 3. BYD ATTO 3  (Yuan Plus in China)
  // ══════════════════════════════════════════════════════
  {
    id: 'atto3',
    name: 'BYD Atto 3',
    chineseName: '比亚迪元Plus (Yuán Puls)',
    series: 'Ocean',
    bodyType: 'SUV',
    powertrain: ['BEV'],
    segment: 'Compact SUV',
    launched: '2022',
    platform: 'e-Platform 3.0',
    description:
      'BYD\'s first major global export success. A practical 5-seat compact SUV that blends a bold interior design with solid range and BYD\'s Blade Battery. Named Yuan Plus in China, it became a top-10 seller in multiple European markets and remains one of BYD\'s most globally available models.',
    tagline: 'Expressive. Dynamic. Unstoppable.',
    dimensions: {
      length: 4455,
      width: 1875,
      height: 1615,
      wheelbase: 2720,
    },
    seatingCapacity: 5,
    trunkLiters: 440,
    frunkLiters: 0,
    variants: [
      {
        name: 'Standard Range',
        drivetrain: 'FWD',
        batteryKwh: 49.92,
        powerKw: 150,
        powerHp: 201,
        torqueNm: 310,
        acceleration0to100s: 7.3,
        topSpeedKmh: 160,
        rangeKm: 345,
        rangeStandard: 'WLTP',
        chargingAcKw: 7,
        chargingDcKw: 70,
      },
      {
        name: 'Extended Range',
        drivetrain: 'FWD',
        batteryKwh: 60.48,
        powerKw: 150,
        powerHp: 201,
        torqueNm: 310,
        acceleration0to100s: 7.3,
        topSpeedKmh: 160,
        rangeKm: 420,
        rangeStandard: 'WLTP',
        chargingAcKw: 7,
        chargingDcKw: 88,
      },
    ],
    keyFeatures: [
      '12.8-inch rotating touchscreen',
      'Guitar-string inspired interior door inserts',
      'BYD Blade Battery LFP — 8 yr / 160,000 km warranty',
      'V2L (Vehicle-to-Load) 2.2 kW',
      'DiPilot driver assistance (12 sensors)',
      'ANCAP 5-star safety rated',
      'Apple CarPlay & Android Auto',
    ],
    regions: [
      { name: 'China', localModelName: 'BYD Yuan Plus', since: '2022', availability: 'Current', startingPriceUSD: 16000 },
      { name: 'Europe', localModelName: 'BYD Atto 3', since: '2022', availability: 'Current', startingPriceUSD: 37000 },
      { name: 'UK', localModelName: 'BYD Atto 3', since: '2023', availability: 'Current', startingPriceUSD: 36000 },
      { name: 'Australia', localModelName: 'BYD Atto 3', since: '2022', availability: 'Current', startingPriceUSD: 34000 },
      { name: 'New Zealand', localModelName: 'BYD Atto 3', since: '2023', availability: 'Current' },
      { name: 'India', localModelName: 'BYD Atto 3', since: '2023', availability: 'Current', startingPriceUSD: 35000 },
      { name: 'Singapore', localModelName: 'BYD Atto 3', since: '2023', availability: 'Current' },
      { name: 'Thailand', localModelName: 'BYD Atto 3', since: '2023', availability: 'Current' },
      { name: 'Israel', localModelName: 'BYD Atto 3', since: '2023', availability: 'Current' },
      { name: 'Middle East', localModelName: 'BYD Atto 3', since: '2023', availability: 'Current' },
      { name: 'Japan', localModelName: 'BYD Atto 3', since: '2023', availability: 'Current' },
    ],
    images: {
      hero: 'https://www.byd.com/material/byd-site/eu/electric-cars/atto3/atto3-hero-banner.jpg', // * CDN pattern
      exterior: [
        {
          label: 'Front 3/4 — Surf Blue',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/BYD_ATTO_3_%28first_generation%2C_facelift%2C_China%29_front.jpg/1280px-BYD_ATTO_3_%28first_generation%2C_facelift%2C_China%29_front.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Side Profile — Ski White',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/BYD_Atto_3_right.jpg/1280px-BYD_Atto_3_right.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear 3/4',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/BYD_ATTO_3_%28first_generation%2C_facelift%2C_China%29_rear.jpg/1280px-BYD_ATTO_3_%28first_generation%2C_facelift%2C_China%29_rear.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Front — EU spec',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/atto3/atto3-front.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
      interior: [
        {
          label: 'Dashboard & Rotating Display',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/BYD_Atto_3_interior_2023.jpg/1280px-BYD_Atto_3_interior_2023.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Guitar-String Door Inserts',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/atto3/atto3-interior-door.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
        {
          label: 'Rear Passenger Space',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/atto3/atto3-interior-rear.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
        {
          label: 'Boot Space (440 L)',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/atto3/atto3-boot.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
    },
    officialLinks: [
      { region: 'Europe', url: 'https://www.byd.com/eu/electric-cars/atto3' },
      { region: 'UK', url: 'https://www.byd.com/uk/electric-cars/atto-3' },
      { region: 'Australia', url: 'https://www.byd.com/au/car/atto3.html' },
      { region: 'India', url: 'https://www.byd.in/electric-vehicle/atto-3.html' },
    ],
  },

  // ══════════════════════════════════════════════════════
  // 4. BYD SEAL
  // ══════════════════════════════════════════════════════
  {
    id: 'seal',
    name: 'BYD Seal',
    chineseName: '比亚迪海豹 (Hǎibào)',
    series: 'Ocean',
    bodyType: 'Sedan',
    powertrain: ['BEV'],
    segment: 'Mid-size Electric Sedan',
    launched: '2022',
    platform: 'e-Platform 3.0 (800 V architecture)',
    description:
      'BYD\'s flagship Ocean Series sedan and its most technologically advanced consumer model at launch. Built on an 800 V platform with CTB (Cell-to-Body) technology integrating the Blade Battery into the car\'s floor structure for record torsional rigidity. iF Design Award winner. Competes directly with the Tesla Model 3.',
    tagline: 'Dynamic and Intelligent.',
    dimensions: {
      length: 4800,
      width: 1875,
      height: 1460,
      wheelbase: 2920,
    },
    seatingCapacity: 5,
    trunkLiters: 485,
    frunkLiters: 53,
    variants: [
      {
        name: 'Dynamic (RWD)',
        drivetrain: 'RWD',
        batteryKwh: 61.44,
        powerKw: 150,
        powerHp: 204,
        torqueNm: 310,
        acceleration0to100s: 7.6,
        topSpeedKmh: 180,
        rangeKm: 460,
        rangeStandard: 'WLTP',
        chargingAcKw: 7,
        chargingDcKw: 110,
      },
      {
        name: 'Premium (RWD)',
        drivetrain: 'RWD',
        batteryKwh: 82.56,
        powerKw: 230,
        powerHp: 313,
        torqueNm: 360,
        acceleration0to100s: 5.9,
        topSpeedKmh: 180,
        rangeKm: 570,
        rangeStandard: 'WLTP',
        chargingAcKw: 11,
        chargingDcKw: 150,
      },
      {
        name: 'Performance (AWD)',
        drivetrain: 'AWD',
        batteryKwh: 82.56,
        powerKw: 390,
        powerHp: 530,
        torqueNm: 670,
        acceleration0to100s: 3.8,
        topSpeedKmh: 180,
        rangeKm: 520,
        rangeStandard: 'WLTP',
        chargingAcKw: 11,
        chargingDcKw: 150,
      },
    ],
    keyFeatures: [
      'CTB (Cell-to-Body) technology — 40,500 N·m/° torsional rigidity',
      'iF Design Award 2023 winner',
      '15.6-inch rotating touchscreen',
      '800 V architecture for rapid DC charging (150 kW)',
      'iTAC intelligent torque control',
      'Pop-out flush door handles',
      'Dynaudio 12-speaker Hi-Fi (Premium/Performance)',
      'Panoramic glass roof',
      'DiPilot driver assistance',
      'V2L 3.3 kW',
    ],
    regions: [
      { name: 'China', localModelName: 'BYD Seal', since: '2022', availability: 'Current', startingPriceUSD: 22000 },
      { name: 'Europe', localModelName: 'BYD Seal', since: '2023', availability: 'Current', startingPriceUSD: 41000 },
      { name: 'UK', localModelName: 'BYD Seal', since: '2024', availability: 'Current', startingPriceUSD: 43000 },
      { name: 'Australia', localModelName: 'BYD Seal', since: '2023', availability: 'Current', startingPriceUSD: 43000 },
      { name: 'New Zealand', localModelName: 'BYD Seal', since: '2023', availability: 'Current' },
      { name: 'Singapore', localModelName: 'BYD Seal', since: '2023', availability: 'Current' },
      { name: 'Thailand', localModelName: 'BYD Seal', since: '2023', availability: 'Current' },
      { name: 'Malaysia', localModelName: 'BYD Seal', since: '2023', availability: 'Current' },
      { name: 'India', localModelName: 'BYD Seal', since: '2024', availability: 'Current' },
      { name: 'Middle East', localModelName: 'BYD Seal', since: '2024', availability: 'Current' },
      { name: 'Japan', localModelName: 'BYD Seal', since: '2023', availability: 'Current' },
    ],
    images: {
      hero: 'https://www.byd.com/material/byd-site/eu/electric-cars/seal/seal-kv-banner.jpg', // * CDN pattern
      exterior: [
        {
          label: 'Front 3/4 — Atlantis Grey',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/BYD_Seal_%281st_generation%2C_China%2C_2022%29.jpg/1280px-BYD_Seal_%281st_generation%2C_China%2C_2022%29.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Side Profile — Dark Blue',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/BYD_Seal_side.jpg/1280px-BYD_Seal_side.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear — LED Light Bar',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/BYD_Seal_rear.jpg/1280px-BYD_Seal_rear.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Front — EU Polar White',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/seal/seal-front-white.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
      interior: [
        {
          label: 'Dashboard — 15.6" Rotating Screen',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/BYD_Seal_interior.jpg/1280px-BYD_Seal_interior.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Sport Seats — Black Nappa Leather',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/seal/seal-interior-seats.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
        {
          label: 'Centre Console & Gear Selector',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/seal/seal-interior-console.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
        {
          label: 'Frunk (53 L)',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/seal/seal-frunk.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
    },
    officialLinks: [
      { region: 'Europe', url: 'https://www.byd.com/eu/electric-cars/seal' },
      { region: 'UK', url: 'https://www.byd.com/uk/electric-cars/seal' },
      { region: 'Australia', url: 'https://www.byd.com/au/car/seal.html' },
      { region: 'USA', url: 'https://www.byd.com/us' },
    ],
  },

  // ══════════════════════════════════════════════════════
  // 5. BYD SEALION 7  (Seal U in some markets)
  // ══════════════════════════════════════════════════════
  {
    id: 'sealion7',
    name: 'BYD Sealion 7',
    chineseName: '比亚迪海狮7 (Hǎishī 7)',
    series: 'Ocean',
    bodyType: 'SUV',
    powertrain: ['BEV'],
    segment: 'Mid-size Electric SUV',
    launched: '2024',
    platform: 'e-Platform 3.0',
    description:
      'BYD\'s premium mid-size all-electric SUV positioned to compete directly with the Tesla Model Y. Features a 15.6-inch rotating touchscreen, Nappa leather, a massive panoramic roof, and available AWD with 530 hp. ANCAP 5-star rated in 2025. Equipped with a 9-airbag system and BYD\'s full DiPilot suite.',
    tagline: 'Future Forward. Road Ready.',
    dimensions: {
      length: 4830,
      width: 1925,
      height: 1620,
      wheelbase: 2930,
    },
    seatingCapacity: 5,
    trunkLiters: 520,
    frunkLiters: 58,
    variants: [
      {
        name: 'Comfort RWD',
        drivetrain: 'RWD',
        batteryKwh: 82.5,
        powerKw: 230,
        powerHp: 317,
        torqueNm: 380,
        acceleration0to100s: 6.7,
        topSpeedKmh: 200,
        rangeKm: 483,
        rangeStandard: 'WLTP',
        chargingAcKw: 11,
        chargingDcKw: 150,
      },
      {
        name: 'Design AWD',
        drivetrain: 'AWD',
        batteryKwh: 82.5,
        powerKw: 390,
        powerHp: 530,
        torqueNm: 690,
        acceleration0to100s: 4.5,
        topSpeedKmh: 215,
        rangeKm: 456,
        rangeStandard: 'WLTP',
        chargingAcKw: 11,
        chargingDcKw: 150,
      },
      {
        name: 'Excellence AWD',
        drivetrain: 'AWD',
        batteryKwh: 91.3,
        powerKw: 390,
        powerHp: 530,
        torqueNm: 690,
        acceleration0to100s: 4.5,
        topSpeedKmh: 215,
        rangeKm: 502,
        rangeStandard: 'WLTP',
        chargingAcKw: 11,
        chargingDcKw: 230,
      },
    ],
    keyFeatures: [
      'ANCAP 5-star safety (2025)',
      '9 airbags standard (incl. rear side chest)',
      '15.6-inch rotating touchscreen',
      '2.1 m² panoramic glass roof',
      'Dynaudio 12-channel audio (Excellence)',
      'Nappa leather seats with ventilation & massage',
      'HUD display (Excellence)',
      'Blind-spot video monitoring on touchscreen',
      '360° camera + parking sensors',
      'V2L 3.3 kW',
    ],
    regions: [
      { name: 'China', localModelName: 'BYD Sealion 7', since: '2024', availability: 'Current', startingPriceUSD: 25000 },
      { name: 'Europe', localModelName: 'BYD Sealion 7', since: '2024', availability: 'Current', startingPriceUSD: 43000 },
      { name: 'UK', localModelName: 'BYD Sealion 7', since: '2025', availability: 'Current', startingPriceUSD: 44000 },
      { name: 'Australia', localModelName: 'BYD Sealion 7', since: '2024', availability: 'Current', startingPriceUSD: 47000 },
      { name: 'New Zealand', localModelName: 'BYD Sealion 7', since: '2025', availability: 'Current' },
      { name: 'Singapore', localModelName: 'BYD Sealion 7', since: '2025', availability: 'Current' },
      { name: 'Thailand', localModelName: 'BYD Sealion 7', since: '2025', availability: 'Current' },
      { name: 'Malaysia', localModelName: 'BYD Sealion 7', since: '2025', availability: 'Current' },
      { name: 'Indonesia', localModelName: 'BYD Sealion 7', since: '2025', availability: 'Current' },
      { name: 'Hong Kong', localModelName: 'BYD Sealion 7', since: '2024', availability: 'Current' },
    ],
    images: {
      hero: 'https://www.byd.com/material/byd-site/eu/electric-cars/sealion-7/sealion7-kv-banner.jpg', // * CDN pattern
      exterior: [
        {
          label: 'Front 3/4 — Night Black',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/BYD_Sealion_7_front.jpg/1280px-BYD_Sealion_7_front.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Side Profile — Quartz White',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/BYD_Sealion_7_side.jpg/1280px-BYD_Sealion_7_side.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear — Water-Droplet Taillights',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/BYD_Sealion_7_rear.jpg/1280px-BYD_Sealion_7_rear.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: '20-inch Alloy Wheels — Performance',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/sealion-7/sealion7-wheels.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
      interior: [
        {
          label: 'Dashboard — 15.6" Rotating Screen',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/BYD_Sealion_7_interior.jpg/1280px-BYD_Sealion_7_interior.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Nappa Leather Seats — Ventilated',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/sealion-7/sealion7-seats.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
        {
          label: 'Panoramic Roof (2.1 m²)',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/sealion-7/sealion7-panoroof.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
        {
          label: 'Boot Space (520 L)',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/sealion-7/sealion7-boot.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
    },
    officialLinks: [
      { region: 'Europe', url: 'https://www.byd.com/eu/electric-cars/sealion-7' },
      { region: 'UK', url: 'https://www.byd.com/uk/electric-cars/sealion-7' },
      { region: 'Australia', url: 'https://www.byd.com/au/car/sealion7.html' },
    ],
  },

  // ══════════════════════════════════════════════════════
  // 6. BYD HAN
  // ══════════════════════════════════════════════════════
  {
    id: 'han',
    name: 'BYD Han',
    chineseName: '比亚迪汉 (Hàn)',
    series: 'Dynasty',
    bodyType: 'Sedan',
    powertrain: ['BEV', 'PHEV'],
    segment: 'Full-size Luxury Sedan',
    launched: '2020',
    platform: 'e-Platform 3.0 / DM 5.0',
    description:
      'BYD\'s flagship luxury sedan. Named after the Han Dynasty, it embodies premium materials, low drag (Cd 0.23), and performance matching European rivals. The AWD version accelerates to 100 km/h in 3.9s. Available as both a pure BEV and a plug-in hybrid. The 2025 Han EV upgraded to an 800 V high-voltage architecture.',
    tagline: 'The Epitome of Electric Luxury.',
    dimensions: {
      length: 4975,
      width: 1910,
      height: 1495,
      wheelbase: 2920,
    },
    seatingCapacity: 5,
    trunkLiters: 410,
    variants: [
      {
        name: 'EV Standard Range (FWD)',
        drivetrain: 'FWD',
        batteryKwh: 64.8,
        powerKw: 163,
        powerHp: 219,
        torqueNm: 330,
        acceleration0to100s: 7.9,
        topSpeedKmh: 185,
        rangeKm: 506,
        rangeStandard: 'CLTC',
        chargingAcKw: 7,
        chargingDcKw: 120,
      },
      {
        name: 'EV Long Range (FWD)',
        drivetrain: 'FWD',
        batteryKwh: 76.9,
        powerKw: 163,
        powerHp: 219,
        torqueNm: 330,
        acceleration0to100s: 7.9,
        topSpeedKmh: 185,
        rangeKm: 605,
        rangeStandard: 'CLTC',
        chargingAcKw: 7,
        chargingDcKw: 120,
      },
      {
        name: 'EV Flagship (AWD)',
        drivetrain: 'AWD',
        batteryKwh: 85.44,
        powerKw: 380,
        powerHp: 517,
        torqueNm: 680,
        acceleration0to100s: 3.9,
        topSpeedKmh: 185,
        rangeKm: 550,
        rangeStandard: 'CLTC',
        chargingAcKw: 11,
        chargingDcKw: 120,
      },
    ],
    keyFeatures: [
      'Ultra-low drag coefficient: Cd 0.23',
      '15.6-inch rotating touchscreen',
      'Nappa leather, crystal gear lever',
      '10-point massage front seats',
      'Dynaudio 12-speaker premium audio',
      'DiSus adaptive suspension (OTA upgradeable)',
      '7 airbags, ADAS Level 2',
      'BYD Blade Battery — nail penetration tested',
    ],
    regions: [
      { name: 'China', localModelName: 'BYD Han', since: '2020', availability: 'Current', startingPriceUSD: 26000 },
      { name: 'Europe', localModelName: 'BYD Han', since: '2022', availability: 'Current', startingPriceUSD: 52000 },
      { name: 'USA', localModelName: 'BYD Han', since: '2023', availability: 'Current', startingPriceUSD: 46000 },
      { name: 'Australia', localModelName: 'BYD Han', since: '2024', availability: 'Current' },
      { name: 'Norway', localModelName: 'BYD Han', since: '2022', availability: 'Current' },
      { name: 'Singapore', localModelName: 'BYD Han', since: '2023', availability: 'Current' },
      { name: 'Thailand', localModelName: 'BYD Han', since: '2023', availability: 'Current' },
      { name: 'Middle East', localModelName: 'BYD Han', since: '2023', availability: 'Current' },
    ],
    images: {
      // This banner URL is confirmed from BYD's US website
      hero: 'https://www.byd.com/material/byd-site/america-public/new-homepage/kv-banner/%E7%BD%91%E9%A1%B5banner%E6%94%B9%E7%89%8820250625pc.jpg',
      exterior: [
        {
          label: 'Front 3/4 — Midnight Black',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/BYD_Han_EV_%282020%29_01.jpg/1280px-BYD_Han_EV_%282020%29_01.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Side Profile — Glacier White',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/BYD_Han_EV_side.jpg/1280px-BYD_Han_EV_side.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear — Full-width LED Bar',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/BYD_Han_EV_rear.jpg/1280px-BYD_Han_EV_rear.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Front Fascia — Dragon Face',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/han/han-front-detail.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
      interior: [
        {
          label: 'Dashboard — Nappa Leather & Crystal Shifter',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/BYD_Han_interior.jpg/1280px-BYD_Han_interior.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: '15.6" Rotating Touchscreen',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/han/han-interior-screen.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
        {
          label: 'Rear Cabin — Executive Space',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/han/han-interior-rear.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
        {
          label: 'Trunk (410 L)',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/han/han-trunk.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
    },
    officialLinks: [
      { region: 'USA', url: 'https://www.byd.com/us/car/han-ev' },
      { region: 'Europe', url: 'https://www.byd.com/eu/electric-cars/han' },
      { region: 'Australia', url: 'https://www.byd.com/au/car/han.html' },
    ],
  },

  // ══════════════════════════════════════════════════════
  // 7. BYD TANG
  // ══════════════════════════════════════════════════════
  {
    id: 'tang',
    name: 'BYD Tang',
    chineseName: '比亚迪唐 (Táng)',
    series: 'Dynasty',
    bodyType: 'SUV',
    powertrain: ['BEV', 'PHEV'],
    segment: 'Large 7-seat SUV',
    launched: '2018',
    platform: 'e-Platform 3.0 / DM 5.0',
    description:
      'BYD\'s large 7-seat family SUV, named after the Tang Dynasty. The EV version offers 530 km WLTP range on a massive 108.8 kWh battery with dual motors and AWD. Available as both a full electric and a plug-in hybrid, it is popular across Europe, SE Asia, and Oceania as a premium family hauler.',
    tagline: 'Power. Space. Prestige.',
    dimensions: {
      length: 4870,
      width: 1950,
      height: 1745,
      wheelbase: 2820,
    },
    seatingCapacity: 7,
    trunkLiters: 235, // Seats up (7-seater config)
    variants: [
      {
        name: 'EV AWD',
        drivetrain: 'AWD',
        batteryKwh: 108.8,
        powerKw: 360,
        powerHp: 489,
        torqueNm: 680,
        acceleration0to100s: 4.6,
        topSpeedKmh: 200,
        rangeKm: 530,
        rangeStandard: 'WLTP',
        chargingAcKw: 11,
        chargingDcKw: 110,
      },
      {
        name: 'DM-i PHEV AWD',
        drivetrain: 'AWD',
        batteryKwh: 24.69,
        powerKw: 195,
        powerHp: 265,
        torqueNm: 470,
        acceleration0to100s: 4.9,
        topSpeedKmh: 180,
        rangeKm: 100, // EV-only range
        rangeStandard: 'WLTP',
        chargingAcKw: 7,
        chargingDcKw: 40,
      },
    ],
    keyFeatures: [
      '7-seat flexible configuration',
      '108.8 kWh Blade Battery (EV) — largest in BYD lineup',
      '15.6-inch rotating touchscreen',
      'Dynaudio 12-speaker audio',
      'Air suspension with height adjustment',
      'Intelligent DiSus suspension',
      'Third-row heated seats',
      'DiPilot advanced driver assistance',
    ],
    regions: [
      { name: 'China', localModelName: 'BYD Tang', since: '2018', availability: 'Current', startingPriceUSD: 36000 },
      { name: 'Europe', localModelName: 'BYD Tang', since: '2022', availability: 'Current', startingPriceUSD: 72000 },
      { name: 'Norway', localModelName: 'BYD Tang', since: '2021', availability: 'Current' },
      { name: 'Australia', localModelName: 'BYD Tang', since: '2023', availability: 'Current', startingPriceUSD: 64000 },
      { name: 'New Zealand', localModelName: 'BYD Tang', since: '2023', availability: 'Current' },
      { name: 'Singapore', localModelName: 'BYD Tang', since: '2023', availability: 'Current' },
      { name: 'Thailand', localModelName: 'BYD Tang', since: '2024', availability: 'Current' },
      { name: 'Middle East', localModelName: 'BYD Tang', since: '2024', availability: 'Current' },
    ],
    images: {
      hero: 'https://www.byd.com/material/byd-site/eu/electric-cars/tang/tang-kv-banner.jpg', // * CDN pattern
      exterior: [
        {
          label: 'Front 3/4 — Dragon Face Grille',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/BYD_Tang_EV_600_front.jpg/1280px-BYD_Tang_EV_600_front.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Side Profile — 7-seat stance',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/BYD_Tang_EV_side.jpg/1280px-BYD_Tang_EV_side.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear — LED Light Strip',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/BYD_Tang_EV_600_rear.jpg/1280px-BYD_Tang_EV_600_rear.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Front — EU Spec',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/tang/tang-front.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
      interior: [
        {
          label: 'Dashboard — Premium Trim',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/BYD_Tang_interior.jpg/1280px-BYD_Tang_interior.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: '15.6" Rotating Screen & Centre Console',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/tang/tang-interior-screen.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
        {
          label: 'Third Row — 7-Seat Config',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/tang/tang-interior-3rdrow.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
    },
    officialLinks: [
      { region: 'Europe', url: 'https://www.byd.com/eu/electric-cars/tang' },
      { region: 'Australia', url: 'https://www.byd.com/au/car/tang.html' },
      { region: 'Norway', url: 'https://www.byd.com/no/electric-cars/tang' },
    ],
  },

  // ══════════════════════════════════════════════════════
  // 8. YANGWANG U8
  // ══════════════════════════════════════════════════════
  {
    id: 'yangwang-u8',
    name: 'Yangwang U8',
    chineseName: '仰望U8 (Yǎngwàng U8)',
    series: 'Yangwang',
    bodyType: 'SUV',
    powertrain: ['EREV'],
    segment: 'Full-size Ultra-Luxury Off-Road EREV SUV',
    launched: '2023',
    platform: 'e⁴ Platform (YiSiFang — independent quad-motor)',
    description:
      'BYD\'s flagship luxury sub-brand Yangwang\'s first model. An ultra-luxury range-extended electric off-road SUV combining a 2.0 L turbo range extender with four independent electric motors (one per wheel). Can float on water for 30 minutes, drive on three wheels, and perform a tank turn. Priced above $150,000 USD.',
    tagline: 'Beyond Every Horizon.',
    dimensions: {
      length: 5319,
      width: 2050,
      height: 1930,
      wheelbase: 3050,
    },
    seatingCapacity: 5,
    trunkLiters: 500,
    variants: [
      {
        name: 'Yangwang U8 Standard',
        drivetrain: 'AWD',
        batteryKwh: 49.05,
        powerKw: 880,
        powerHp: 1196,
        torqueNm: 1280,
        acceleration0to100s: 3.6,
        topSpeedKmh: 200,
        rangeKm: 1000, // CLTC combined (petrol + electric)
        rangeStandard: 'CLTC',
        chargingAcKw: 7,
        chargingDcKw: 110,
      },
    ],
    keyFeatures: [
      'YiSiFang quad-motor with independent wheel torque control',
      'DiSus-P intelligent body control (can jump each axle)',
      'Amphibious — can float & paddle on water for 30 min',
      'Tank turn capability (zero-radius spinning)',
      'Can drive safely on 3 wheels',
      '2.0 L turbo range extender (180 km electric-only range)',
      'Bulletproof glass option',
      '23-inch wheels',
      'Luxury wood & Alcantara interior',
      'Dual-screen rear entertainment',
    ],
    regions: [
      { name: 'China', localModelName: 'Yangwang U8', since: '2023', availability: 'Current', startingPriceUSD: 152000 },
      { name: 'UAE', localModelName: 'Yangwang U8', since: '2025', availability: 'Current', startingPriceUSD: 175000 },
      { name: 'Middle East', localModelName: 'Yangwang U8', since: '2025', availability: 'Current' },
    ],
    images: {
      hero: 'https://www.byd.com/material/byd-site/yangwang/u8/u8-kv-banner.jpg', // * CDN pattern
      exterior: [
        {
          label: 'Front 3/4 — Titanium Black',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Yangwang_U8_front.jpg/1280px-Yangwang_U8_front.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Side Profile — Massive Presence',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Yangwang_U8_side.jpg/1280px-Yangwang_U8_side.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear — LED Light Bar',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Yangwang_U8_rear.jpg/1280px-Yangwang_U8_rear.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: '23-inch Wheels & Air Suspension',
          url: 'https://www.byd.com/material/byd-site/yangwang/u8/u8-wheel-detail.jpg', // * CDN pattern
          source: 'BYD Yangwang',
        },
      ],
      interior: [
        {
          label: 'Dashboard — Wood & Alcantara',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Yangwang_U8_interior.jpg/1280px-Yangwang_U8_interior.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Dual Rear Entertainment Screens',
          url: 'https://www.byd.com/material/byd-site/yangwang/u8/u8-interior-rear-screens.jpg', // * CDN pattern
          source: 'BYD Yangwang',
        },
        {
          label: 'Centre Console & Controls',
          url: 'https://www.byd.com/material/byd-site/yangwang/u8/u8-interior-console.jpg', // * CDN pattern
          source: 'BYD Yangwang',
        },
      ],
    },
    officialLinks: [
      { region: 'China', url: 'https://www.yangwang.com/yangwang-u8' },
      { region: 'Global', url: 'https://www.byd.com/us/news-list/YANGWANG-U8-Hits-the-Road-Redefining-the-Limits-of-Super-Off-Road-Performance.html' },
    ],
  },

  // ══════════════════════════════════════════════════════
  // 9. YANGWANG U9
  // ══════════════════════════════════════════════════════
  {
    id: 'yangwang-u9',
    name: 'Yangwang U9',
    chineseName: '仰望U9 (Yǎngwàng U9)',
    series: 'Yangwang',
    bodyType: 'Supercar',
    powertrain: ['BEV'],
    segment: 'Electric Hypercar',
    launched: '2024',
    platform: 'e⁴ Platform + DiSus-X Intelligent Body Control',
    description:
      'BYD\'s pure electric hypercar — the fastest production EV from China. Quad-motor setup delivers 1,287 hp and 1,680 Nm. Top speed of 309.19 km/h. The DiSus-X suspension can lift each axle independently at 500 mm/s, enabling the car to jump, dance, and drive on three wheels. The Track Edition set the EV top speed record at 472 km/h in 2025.',
    tagline: 'Faster Than Imagination.',
    dimensions: {
      length: 4966,
      width: 2029,
      height: 1295,
      wheelbase: 2900,
    },
    seatingCapacity: 2,
    trunkLiters: 60,
    variants: [
      {
        name: 'Yangwang U9',
        drivetrain: 'AWD',
        batteryKwh: 80,
        powerKw: 960,
        powerHp: 1287,
        torqueNm: 1680,
        acceleration0to100s: 2.36,
        topSpeedKmh: 309,
        rangeKm: 450, // estimated CLTC
        rangeStandard: 'CLTC',
        chargingAcKw: 11,
        chargingDcKw: 500, // dual plug ultra-fast
      },
    ],
    keyFeatures: [
      '4 independent motors — one per wheel',
      'DiSus-X suspension: 75 mm adjustable travel, 500 mm/s lift speed',
      'Can jump all 4 wheels simultaneously',
      'Can dance to music via suspension control',
      'Safe to drive on 3 wheels (one tire lost)',
      'Butterfly doors',
      '800 V platform + 500 kW dual-plug charging',
      '12 active/passive aerodynamic packages',
      'Alcantara & carbon fibre interior',
      'Track Edition: 472 km/h EV world top speed record (2025)',
    ],
    regions: [
      { name: 'China', localModelName: 'Yangwang U9', since: '2024', availability: 'Current', startingPriceUSD: 252000 },
      { name: 'UAE', localModelName: 'Yangwang U9', since: '2025', availability: 'Current', startingPriceUSD: 300000 },
      { name: 'Mexico', localModelName: 'Yangwang U9 Xtreme', since: '2024', availability: 'Current' },
    ],
    images: {
      // Confirmed from BYD Mexico / US CDN
      hero: 'https://www.byd.com/material/byd-site/mx/-new-homepage/main-banners/u9-homepage-banner-pc.jpg',
      exterior: [
        {
          label: 'Front 3/4 — Titanium Black',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Yangwang_U9_front.jpg/1280px-Yangwang_U9_front.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Side Profile — Low & Aggressive',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Yangwang_U9_side.jpg/1280px-Yangwang_U9_side.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Butterfly Doors Open',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Yangwang_U9_doors.jpg/1280px-Yangwang_U9_doors.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear — Active Aero Diffuser',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Yangwang_U9_rear.jpg/1280px-Yangwang_U9_rear.jpg',
          source: 'Wikimedia Commons',
        },
      ],
      interior: [
        {
          label: 'Cockpit — Alcantara & Carbon Fibre',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Yangwang_U9_interior.jpg/1280px-Yangwang_U9_interior.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Steering Wheel & Instrument Cluster',
          url: 'https://www.byd.com/material/byd-site/yangwang/u9/u9-interior-wheel.jpg', // * CDN pattern
          source: 'BYD Yangwang',
        },
        {
          label: 'Racing Bucket Seats',
          url: 'https://www.byd.com/material/byd-site/yangwang/u9/u9-interior-seats.jpg', // * CDN pattern
          source: 'BYD Yangwang',
        },
      ],
    },
    officialLinks: [
      { region: 'USA/Global', url: 'https://www.byd.com/us/news-list/YANGWANG-Launched-the-U9-Priced-at-1-68-Million-RMB' },
      { region: 'China', url: 'https://www.yangwang.com/yangwang-u9' },
    ],
  },

  // ══════════════════════════════════════════════════════
  // 10. BYD SEAL U  (Sealion 6 in China)
  // ══════════════════════════════════════════════════════
  {
    id: 'seal-u',
    name: 'BYD Seal U',
    chineseName: '比亚迪海豹U / 海狮6 (Hǎibào U / Hǎishī 6)',
    series: 'Ocean',
    bodyType: 'SUV',
    powertrain: ['BEV', 'PHEV'],
    segment: 'Compact-to-Mid SUV',
    launched: '2023',
    platform: 'e-Platform 3.0',
    description:
      'The Seal U sits between the Atto 3 and Sealion 7 in BYD\'s Ocean SUV lineup. Available as a BEV and as a DM-i plug-in hybrid, it offers a family-oriented interior, strong safety scores, and practical range. Sold in Europe as Seal U and Seal U DM-i.',
    tagline: 'Space. Power. Intelligence.',
    dimensions: {
      length: 4785,
      width: 1890,
      height: 1668,
      wheelbase: 2785,
    },
    seatingCapacity: 5,
    trunkLiters: 425,
    variants: [
      {
        name: 'BEV RWD',
        drivetrain: 'RWD',
        batteryKwh: 71.8,
        powerKw: 160,
        powerHp: 218,
        torqueNm: 310,
        acceleration0to100s: 9.3,
        topSpeedKmh: 175,
        rangeKm: 420,
        rangeStandard: 'WLTP',
        chargingAcKw: 7,
        chargingDcKw: 100,
      },
      {
        name: 'DM-i PHEV FWD',
        drivetrain: 'FWD',
        batteryKwh: 15.2,
        powerKw: 145,
        powerHp: 197,
        torqueNm: 300,
        acceleration0to100s: 8.5,
        topSpeedKmh: 170,
        rangeKm: 80, // EV range
        rangeStandard: 'WLTP',
        chargingAcKw: 7,
        chargingDcKw: 40,
      },
    ],
    keyFeatures: [
      '12.8-inch rotating touchscreen',
      'BYD Blade Battery LFP',
      'DiPilot driver assistance suite',
      'Spacious 5-seat interior',
      'Available as BEV or PHEV',
      'V2L capability',
    ],
    regions: [
      { name: 'China', localModelName: 'BYD Sealion 6 / Seal U', since: '2023', availability: 'Current', startingPriceUSD: 20000 },
      { name: 'Europe', localModelName: 'BYD Seal U / Seal U DM-i', since: '2023', availability: 'Current', startingPriceUSD: 38000 },
      { name: 'UK', localModelName: 'BYD Seal U DM-i', since: '2024', availability: 'Current' },
      { name: 'Australia', localModelName: 'BYD Seal U', since: '2024', availability: 'Current' },
      { name: 'Thailand', localModelName: 'BYD Seal U', since: '2024', availability: 'Current' },
    ],
    images: {
      hero: 'https://www.byd.com/material/byd-site/eu/electric-cars/seal-u/seal-u-kv-banner.jpg', // * CDN pattern
      exterior: [
        {
          label: 'Front 3/4 — Atlantis Grey',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/BYD_Seal_U_front.jpg/1280px-BYD_Seal_U_front.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Side Profile',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/BYD_Seal_U_side.jpg/1280px-BYD_Seal_U_side.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear — Sleek SUV Roofline',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/BYD_Seal_U_rear.jpg/1280px-BYD_Seal_U_rear.jpg',
          source: 'Wikimedia Commons',
        },
      ],
      interior: [
        {
          label: 'Dashboard & 12.8" Screen',
          url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/BYD_Seal_U_interior.jpg/1280px-BYD_Seal_U_interior.jpg',
          source: 'Wikimedia Commons',
        },
        {
          label: 'Rear Seats & Panoramic Roof',
          url: 'https://www.byd.com/material/byd-site/eu/electric-cars/seal-u/seal-u-interior-rear.jpg', // * CDN pattern
          source: 'BYD Europe',
        },
      ],
    },
    officialLinks: [
      { region: 'Europe', url: 'https://www.byd.com/eu/electric-cars/seal-u' },
      { region: 'Europe (DM-i)', url: 'https://www.byd.com/eu/hybrid-cars/seal-u-dm-i' },
    ],
  },
]

// ─── Helper Utilities ─────────────────────────────────────────────────────────

/** Get all models in a given series */
export const getModelsBySeries = (series: Series): BYDModel[] =>
  bydModels.filter((m) => m.series === series)

/** Get all models available in a specific region */
export const getModelsByRegion = (regionName: string): BYDModel[] =>
  bydModels.filter((m) =>
    m.regions.some((r) => r.name.toLowerCase().includes(regionName.toLowerCase()) && r.availability === 'Current')
  )

/** Get the fastest variant of a model (by 0-100 time) */
export const getFastestVariant = (model: BYDModel) =>
  [...model.variants].sort((a, b) => a.acceleration0to100s - b.acceleration0to100s)[0]

/** Get the longest-range variant */
export const getLongestRangeVariant = (model: BYDModel) =>
  [...model.variants].sort((a, b) => b.rangeKm - a.rangeKm)[0]

/** Summary: all confirmed + pattern-based image URLs per model */
export const getImageNote = () => `
  Image URL Status:
  ✅ Confirmed CDN: han (hero), yangwang-u9 (hero)
  ✅ Confirmed CDN: global icons at /material/byd-site/us/home/global/
  ℹ️  Wikimedia Commons: open-license exterior photos for all models
  * CDN pattern: /material/byd-site/eu/electric-cars/[model]/[filename].jpg
    — These follow BYD's established CDN structure but exact filenames
      must be verified by inspecting the rendered page source at byd.com/eu
`