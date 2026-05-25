import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MODELS = [
    {
        id: "seagull",
        name: "BYD Seagull",
        series: "Ocean",
        bodyType: "Hatchback",
        segment: "City Car",
        tagline: "Affordable. Urban. Electric.",
        description: "The most affordable BYD globally, designed as an entry-level urban commuter. One of the world's best-selling small EVs.",
        launched: "2023",
        primaryRegions: ["China", "Brazil", "Europe", "Indonesia", "Thailand", "Australia"],
        topRegion: "Asia-Pacific",
        trunkLiters: 270,
        seatingCapacity: 5,
        variants: [
            { name: "Standard Range", drivetrain: "FWD", batteryKwh: 30.08, powerHp: 74, torqueNm: 135, acceleration0to100s: 11.5, topSpeedKmh: 130, rangeKm: 305, rangeStandard: "CLTC", chargingDcKw: 30, startingPriceUSD: 9700 },
            { name: "Extended Range (Dolphin Surf)", drivetrain: "FWD", batteryKwh: 43.2, powerHp: 87, torqueNm: 150, acceleration0to100s: 10.8, topSpeedKmh: 130, rangeKm: 340, rangeStandard: "WLTP", chargingDcKw: 40, startingPriceUSD: 23000 }
        ],
        keyFeatures: ["10.1-inch rotating touchscreen", "BYD Blade LFP Battery", "e-Platform 3.0", "Compact footprint — ideal for city parking", "V2L in select markets"],
        color: "#0EA5E9",
        accentColor: "#38BDF8",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/BYD_Seagull_%28EA1%29_front.jpg/1280px-BYD_Seagull_%28EA1%29_front.jpg",
        gallery: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/BYD_Seagull_%28EA1%29_front.jpg/1280px-BYD_Seagull_%28EA1%29_front.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/BYD_Seagull_%28EA1%29_side.jpg/1280px-BYD_Seagull_%28EA1%29_side.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/BYD_Seagull_%28EA1%29_rear.jpg/1280px-BYD_Seagull_%28EA1%29_rear.jpg"
        ],
        dimensions: { length: 3990, width: 1715, height: 1540, wheelbase: 2500 }
    },
    {
        id: "dolphin",
        name: "BYD Dolphin",
        series: "Ocean",
        bodyType: "Hatchback",
        segment: "Compact Hatchback",
        tagline: "Clever. Versatile. Electrifying.",
        description: "BYD's most globally distributed model. A compact 5-door hatchback balancing everyday practicality with modern EV tech.",
        launched: "2021",
        primaryRegions: ["China", "Europe", "UK", "Australia", "Thailand", "Japan", "India"],
        topRegion: "Global",
        trunkLiters: 345,
        seatingCapacity: 5,
        variants: [
            { name: "Standard Range", drivetrain: "FWD", batteryKwh: 44.9, powerHp: 94, torqueNm: 180, acceleration0to100s: 10.9, topSpeedKmh: 150, rangeKm: 315, rangeStandard: "WLTP", chargingDcKw: 65, startingPriceUSD: 27000 },
            { name: "Extended Range", drivetrain: "FWD", batteryKwh: 60.48, powerHp: 201, torqueNm: 310, acceleration0to100s: 7.5, topSpeedKmh: 160, rangeKm: 427, rangeStandard: "WLTP", chargingDcKw: 88, startingPriceUSD: 32000 }
        ],
        keyFeatures: ["12.8-inch rotating central touchscreen", "BYD Blade Battery (LFP)", "V2L up to 2.2 kW", "DiPilot driver assistance", "Dynaudio sound system"],
        color: "#6366F1",
        accentColor: "#A5B4FC",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/BYD_Dolphin_front.jpg/1280px-BYD_Dolphin_front.jpg",
        gallery: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/BYD_Dolphin_front.jpg/1280px-BYD_Dolphin_front.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/BYD_Dolphin_side.jpg/1280px-BYD_Dolphin_side.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/BYD_Dolphin_rear.jpg/1280px-BYD_Dolphin_rear.jpg"
        ],
        dimensions: { length: 4290, width: 1770, height: 1570, wheelbase: 2700 }
    },
    {
        id: "atto3",
        name: "BYD Atto 3",
        series: "Ocean",
        bodyType: "SUV",
        segment: "Compact SUV",
        tagline: "Expressive. Dynamic. Unstoppable.",
        description: "BYD's first major global export success. A practical 5-seat compact SUV with bold design and BYD's Blade Battery.",
        launched: "2022",
        primaryRegions: ["Europe", "UK", "Australia", "India", "Singapore", "Thailand", "Japan", "Middle East"],
        topRegion: "Europe & Asia",
        trunkLiters: 440,
        seatingCapacity: 5,
        variants: [
            { name: "Standard Range", drivetrain: "FWD", batteryKwh: 49.92, powerHp: 201, torqueNm: 310, acceleration0to100s: 7.3, topSpeedKmh: 160, rangeKm: 345, rangeStandard: "WLTP", chargingDcKw: 70, startingPriceUSD: 34000 },
            { name: "Extended Range", drivetrain: "FWD", batteryKwh: 60.48, powerHp: 201, torqueNm: 310, acceleration0to100s: 7.3, topSpeedKmh: 160, rangeKm: 420, rangeStandard: "WLTP", chargingDcKw: 88, startingPriceUSD: 37000 }
        ],
        keyFeatures: ["12.8-inch rotating touchscreen", "Guitar-string door inserts", "Blade Battery — 8yr / 160,000km warranty", "V2L 2.2 kW", "ANCAP 5-star rated", "Apple CarPlay & Android Auto"],
        color: "#10B981",
        accentColor: "#6EE7B7",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/BYD_ATTO_3_%28first_generation%2C_facelift%2C_China%29_front.jpg/1280px-BYD_ATTO_3_%28first_generation%2C_facelift%2C_China%29_front.jpg",
        gallery: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/BYD_ATTO_3_%28first_generation%2C_facelift%2C_China%29_front.jpg/1280px-BYD_ATTO_3_%28first_generation%2C_facelift%2C_China%29_front.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/BYD_Atto_3_right.jpg/1280px-BYD_Atto_3_right.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/BYD_ATTO_3_%28first_generation%2C_facelift%2C_China%29_rear.jpg/1280px-BYD_ATTO_3_%28first_generation%2C_facelift%2C_China%29_rear.jpg"
        ],
        dimensions: { length: 4455, width: 1875, height: 1615, wheelbase: 2720 }
    },
    {
        id: "seal",
        name: "BYD Seal",
        series: "Ocean",
        bodyType: "Sedan",
        segment: "Mid-size Electric Sedan",
        tagline: "Dynamic and Intelligent.",
        description: "BYD's flagship Ocean Series sedan. Built on an 800V platform with CTB technology. iF Design Award winner. Tesla Model 3 rival.",
        launched: "2022",
        primaryRegions: ["China", "Europe", "UK", "Australia", "Singapore", "Thailand", "Japan"],
        topRegion: "Europe & Pacific",
        trunkLiters: 485,
        seatingCapacity: 5,
        variants: [
            { name: "Dynamic RWD", drivetrain: "RWD", batteryKwh: 61.44, powerHp: 204, torqueNm: 310, acceleration0to100s: 7.6, topSpeedKmh: 180, rangeKm: 460, rangeStandard: "WLTP", chargingDcKw: 110, startingPriceUSD: 41000 },
            { name: "Premium RWD", drivetrain: "RWD", batteryKwh: 82.56, powerHp: 313, torqueNm: 360, acceleration0to100s: 5.9, topSpeedKmh: 180, rangeKm: 570, rangeStandard: "WLTP", chargingDcKw: 150, startingPriceUSD: 46000 },
            { name: "Performance AWD", drivetrain: "AWD", batteryKwh: 82.56, powerHp: 530, torqueNm: 670, acceleration0to100s: 3.8, topSpeedKmh: 180, rangeKm: 520, rangeStandard: "WLTP", chargingDcKw: 150, startingPriceUSD: 52000 }
        ],
        keyFeatures: ["CTB technology — 40,500 N·m/° torsional rigidity", "iF Design Award 2023", "15.6-inch rotating touchscreen", "800V architecture", "iTAC intelligent torque control", "V2L 3.3 kW"],
        color: "#F59E0B",
        accentColor: "#FCD34D",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/BYD_Seal_%281st_generation%2C_China%2C_2022%29.jpg/1280px-BYD_Seal_%281st_generation%2C_China%2C_2022%29.jpg",
        gallery: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/BYD_Seal_%281st_generation%2C_China%2C_2022%29.jpg/1280px-BYD_Seal_%281st_generation%2C_China%2C_2022%29.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/BYD_Seal_side.jpg/1280px-BYD_Seal_side.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/BYD_Seal_rear.jpg/1280px-BYD_Seal_rear.jpg"
        ],
        dimensions: { length: 4800, width: 1875, height: 1460, wheelbase: 2920 }
    },
    {
        id: "sealion7",
        name: "BYD Sealion 7",
        series: "Ocean",
        bodyType: "SUV",
        segment: "Mid-size Electric SUV",
        tagline: "Future Forward. Road Ready.",
        description: "BYD's premium mid-size all-electric SUV, rivalling the Tesla Model Y. ANCAP 5-star rated. Massive panoramic roof and 530 hp AWD.",
        launched: "2024",
        primaryRegions: ["China", "Europe", "UK", "Australia", "Singapore", "Thailand", "Malaysia"],
        topRegion: "Europe & Asia-Pacific",
        trunkLiters: 520,
        seatingCapacity: 5,
        variants: [
            { name: "Comfort RWD", drivetrain: "RWD", batteryKwh: 82.5, powerHp: 317, torqueNm: 380, acceleration0to100s: 6.7, topSpeedKmh: 200, rangeKm: 483, rangeStandard: "WLTP", chargingDcKw: 150, startingPriceUSD: 43000 },
            { name: "Design AWD", drivetrain: "AWD", batteryKwh: 82.5, powerHp: 530, torqueNm: 690, acceleration0to100s: 4.5, topSpeedKmh: 215, rangeKm: 456, rangeStandard: "WLTP", chargingDcKw: 150, startingPriceUSD: 48000 },
            { name: "Excellence AWD", drivetrain: "AWD", batteryKwh: 91.3, powerHp: 530, torqueNm: 690, acceleration0to100s: 4.5, topSpeedKmh: 215, rangeKm: 502, rangeStandard: "WLTP", chargingDcKw: 230, startingPriceUSD: 54000 }
        ],
        keyFeatures: ["ANCAP 5-star safety (2025)", "9 airbags standard", "15.6-inch rotating touchscreen", "2.1 m² panoramic roof", "Dynaudio 12-channel audio", "Nappa leather with ventilation & massage"],
        color: "#EC4899",
        accentColor: "#F9A8D4",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/BYD_Sealion_7_front.jpg/1280px-BYD_Sealion_7_front.jpg",
        gallery: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/BYD_Sealion_7_front.jpg/1280px-BYD_Sealion_7_front.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/BYD_Sealion_7_side.jpg/1280px-BYD_Sealion_7_side.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/BYD_Sealion_7_rear.jpg/1280px-BYD_Sealion_7_rear.jpg"
        ],
        dimensions: { length: 4830, width: 1925, height: 1620, wheelbase: 2930 }
    },
    {
        id: "han",
        name: "BYD Han",
        series: "Dynasty",
        bodyType: "Sedan",
        segment: "Full-size Luxury Sedan",
        tagline: "The Epitome of Electric Luxury.",
        description: "BYD's flagship luxury sedan. Ultra-low drag (Cd 0.23), 0–100 in 3.9s AWD, premium materials. 2025 upgrade to 800V architecture.",
        launched: "2020",
        primaryRegions: ["China", "Europe", "USA", "Australia", "Norway", "Singapore", "Thailand"],
        topRegion: "China & Europe",
        trunkLiters: 410,
        seatingCapacity: 5,
        variants: [
            { name: "EV Standard (FWD)", drivetrain: "FWD", batteryKwh: 64.8, powerHp: 219, torqueNm: 330, acceleration0to100s: 7.9, topSpeedKmh: 185, rangeKm: 506, rangeStandard: "CLTC", chargingDcKw: 120, startingPriceUSD: 46000 },
            { name: "EV Long Range (FWD)", drivetrain: "FWD", batteryKwh: 76.9, powerHp: 219, torqueNm: 330, acceleration0to100s: 7.9, topSpeedKmh: 185, rangeKm: 605, rangeStandard: "CLTC", chargingDcKw: 120, startingPriceUSD: 50000 },
            { name: "EV Flagship AWD", drivetrain: "AWD", batteryKwh: 85.44, powerHp: 517, torqueNm: 680, acceleration0to100s: 3.9, topSpeedKmh: 185, rangeKm: 550, rangeStandard: "CLTC", chargingDcKw: 120, startingPriceUSD: 55000 }
        ],
        keyFeatures: ["Cd 0.23 ultra-low drag", "15.6-inch rotating touchscreen", "Nappa leather & crystal gear lever", "10-point massage front seats", "Dynaudio 12-speaker audio", "Blade Battery — nail-penetration tested"],
        color: "#8B5CF6",
        accentColor: "#C4B5FD",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/BYD_Han_EV_%282020%29_01.jpg/1280px-BYD_Han_EV_%282020%29_01.jpg",
        gallery: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/BYD_Han_EV_%282020%29_01.jpg/1280px-BYD_Han_EV_%282020%29_01.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/BYD_Han_EV_side.jpg/1280px-BYD_Han_EV_side.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/BYD_Han_EV_rear.jpg/1280px-BYD_Han_EV_rear.jpg"
        ],
        dimensions: { length: 4975, width: 1910, height: 1495, wheelbase: 2920 }
    },
    {
        id: "tang",
        name: "BYD Tang",
        series: "Dynasty",
        bodyType: "SUV",
        segment: "Large 7-seat SUV",
        tagline: "Power. Space. Prestige.",
        description: "BYD's large 7-seat family SUV. 530 km WLTP on 108.8 kWh, dual motors AWD. Available as BEV and PHEV. Premium family hauler.",
        launched: "2018",
        primaryRegions: ["China", "Europe", "Norway", "Australia", "Singapore", "Thailand", "Middle East"],
        topRegion: "Europe & Oceania",
        trunkLiters: 235,
        seatingCapacity: 7,
        variants: [
            { name: "EV AWD", drivetrain: "AWD", batteryKwh: 108.8, powerHp: 489, torqueNm: 680, acceleration0to100s: 4.6, topSpeedKmh: 200, rangeKm: 530, rangeStandard: "WLTP", chargingDcKw: 110, startingPriceUSD: 64000 },
            { name: "DM-i PHEV AWD", drivetrain: "AWD", batteryKwh: 24.69, powerHp: 265, torqueNm: 470, acceleration0to100s: 4.9, topSpeedKmh: 180, rangeKm: 100, rangeStandard: "WLTP", chargingDcKw: 40, startingPriceUSD: 58000 }
        ],
        keyFeatures: ["7-seat flexible configuration", "108.8 kWh Blade Battery — largest in lineup", "Air suspension with height adjustment", "Dynaudio 12-speaker audio", "Third-row heated seats", "DiPilot advanced driver assistance"],
        color: "#EF4444",
        accentColor: "#FCA5A5",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/BYD_Tang_EV_600_front.jpg/1280px-BYD_Tang_EV_600_front.jpg",
        gallery: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/BYD_Tang_EV_600_front.jpg/1280px-BYD_Tang_EV_600_front.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/BYD_Tang_EV_side.jpg/1280px-BYD_Tang_EV_side.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/BYD_Tang_EV_600_rear.jpg/1280px-BYD_Tang_EV_600_rear.jpg"
        ],
        dimensions: { length: 4870, width: 1950, height: 1745, wheelbase: 2820 }
    },
    {
        id: "yangwang-u8",
        name: "Yangwang U8",
        series: "Yangwang",
        bodyType: "SUV",
        segment: "Ultra-Luxury Off-Road EREV SUV",
        tagline: "Beyond Every Horizon.",
        description: "BYD's ultra-luxury sub-brand. Quad-motor EREV with 1,196 hp. Can float on water 30 min, perform tank turns, drive on 3 wheels.",
        launched: "2023",
        primaryRegions: ["China", "UAE", "Middle East"],
        topRegion: "China & Middle East",
        trunkLiters: 500,
        seatingCapacity: 5,
        variants: [
            { name: "Yangwang U8", drivetrain: "AWD", batteryKwh: 49.05, powerHp: 1196, torqueNm: 1280, acceleration0to100s: 3.6, topSpeedKmh: 200, rangeKm: 1000, rangeStandard: "CLTC", chargingDcKw: 110, startingPriceUSD: 152000 }
        ],
        keyFeatures: ["YiSiFang quad-motor — independent wheel torque", "Amphibious — floats on water 30 min", "Tank turn capability", "Bulletproof glass option", "2.0L turbo range extender", "Luxury wood & Alcantara interior"],
        color: "#D97706",
        accentColor: "#FDE68A",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Yangwang_U8_front.jpg/1280px-Yangwang_U8_front.jpg",
        gallery: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Yangwang_U8_front.jpg/1280px-Yangwang_U8_front.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Yangwang_U8_side.jpg/1280px-Yangwang_U8_side.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Yangwang_U8_rear.jpg/1280px-Yangwang_U8_rear.jpg"
        ],
        dimensions: { length: 5319, width: 2050, height: 1930, wheelbase: 3050 }
    },
    {
        id: "yangwang-u9",
        name: "Yangwang U9",
        series: "Yangwang",
        bodyType: "Supercar",
        segment: "Electric Hypercar",
        tagline: "Faster Than Imagination.",
        description: "China's fastest production EV. 1,287 hp, 0–100 in 2.36s, 309 km/h top speed. DiSus-X suspension can jump all 4 wheels simultaneously.",
        launched: "2024",
        primaryRegions: ["China", "UAE", "Mexico"],
        topRegion: "China & UAE",
        trunkLiters: 60,
        seatingCapacity: 2,
        variants: [
            { name: "Yangwang U9", drivetrain: "AWD", batteryKwh: 80, powerHp: 1287, torqueNm: 1680, acceleration0to100s: 2.36, topSpeedKmh: 309, rangeKm: 450, rangeStandard: "CLTC", chargingDcKw: 500, startingPriceUSD: 252000 }
        ],
        keyFeatures: ["4 independent motors — one per wheel", "DiSus-X suspension: 500 mm/s lift", "Can jump all 4 wheels simultaneously", "Butterfly doors", "800V + 500 kW dual-plug charging", "EV top speed record: 472 km/h (2025)"],
        color: "#DC2626",
        accentColor: "#FCA5A5",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Yangwang_U9_front.jpg/1280px-Yangwang_U9_front.jpg",
        gallery: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Yangwang_U9_front.jpg/1280px-Yangwang_U9_front.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Yangwang_U9_side.jpg/1280px-Yangwang_U9_side.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Yangwang_U9_rear.jpg/1280px-Yangwang_U9_rear.jpg"
        ],
        dimensions: { length: 4966, width: 2029, height: 1295, wheelbase: 2900 }
    },
    {
        id: "seal-u",
        name: "BYD Seal U",
        series: "Ocean",
        bodyType: "SUV",
        segment: "Compact-to-Mid SUV",
        tagline: "Space. Power. Intelligence.",
        description: "The Seal U sits between Atto 3 and Sealion 7. Available as BEV and DM-i PHEV, with family-oriented interior and strong safety scores.",
        launched: "2023",
        primaryRegions: ["China", "Europe", "UK", "Australia", "Thailand"],
        topRegion: "Europe",
        trunkLiters: 425,
        seatingCapacity: 5,
        variants: [
            { name: "BEV RWD", drivetrain: "RWD", batteryKwh: 71.8, powerHp: 218, torqueNm: 310, acceleration0to100s: 9.3, topSpeedKmh: 175, rangeKm: 420, rangeStandard: "WLTP", chargingDcKw: 100, startingPriceUSD: 38000 },
            { name: "DM-i PHEV FWD", drivetrain: "FWD", batteryKwh: 15.2, powerHp: 197, torqueNm: 300, acceleration0to100s: 8.5, topSpeedKmh: 170, rangeKm: 80, rangeStandard: "WLTP", chargingDcKw: 40, startingPriceUSD: 36000 }
        ],
        keyFeatures: ["12.8-inch rotating touchscreen", "Blade Battery LFP", "DiPilot driver assistance", "Available BEV or PHEV", "V2L capability", "Spacious 5-seat interior"],
        color: "#0D9488",
        accentColor: "#5EEAD4",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/BYD_Seal_U_front.jpg/1280px-BYD_Seal_U_front.jpg",
        gallery: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/BYD_Seal_U_front.jpg/1280px-BYD_Seal_U_front.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/BYD_Seal_U_side.jpg/1280px-BYD_Seal_U_side.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/BYD_Seal_U_rear.jpg/1280px-BYD_Seal_U_rear.jpg"
        ],
        dimensions: { length: 4785, width: 1890, height: 1668, wheelbase: 2785 }
    }
];

const SERIES_COLORS = {
    Ocean: "#0EA5E9",
    Dynasty: "#8B5CF6",
    Yangwang: "#D97706",
    Denza: "#10B981"
};

const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

// ─── Quote Modal ───────────────────────────────────────────────────────────────
function QuoteModal({ model, variant, onClose }: { model: any; variant: number; onClose: () => void }) {
    const [form, setForm] = useState({ name: "", email: "", phone: "", country: "", message: "" });
    const [submitted, setSubmitted] = useState(false);
    const selectedVariant = model.variants[variant || 0];

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.95 }}
                transition={{ type: "spring", damping: 28, stiffness: 350 }}
                className="modal-box"
            >
                <button className="modal-close" onClick={onClose}>✕</button>
                <AnimatePresence mode="wait">
                    {!submitted ? (
                        <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <div className="modal-header">
                                <div className="modal-car-badge" style={{ background: model.color + "22", borderColor: model.color + "44" }}>
                                    <span style={{ color: model.color, fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 2 }}>{model.series.toUpperCase()}</span>
                                </div>
                                <h2 className="modal-title">Get a Quote</h2>
                                <p className="modal-subtitle">{model.name} — {selectedVariant.name}</p>
                                <div className="modal-price-row">
                                    <span className="modal-price">From {fmt(selectedVariant.startingPriceUSD)}</span>
                                    <span className="modal-price-label">Starting price</span>
                                </div>
                            </div>
                            <form onSubmit={handleSubmit} className="quote-form">
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Full name</label>
                                        <input required placeholder="Your full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                                    </div>
                                    <div className="form-group">
                                        <label>Email address</label>
                                        <input required type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                                    </div>
                                    <div className="form-group">
                                        <label>Phone number</label>
                                        <input placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                                    </div>
                                    <div className="form-group">
                                        <label>Country</label>
                                        <input required placeholder="e.g. United Kingdom" value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} />
                                    </div>
                                </div>
                                <div className="form-group full-width">
                                    <label>Message (optional)</label>
                                    <textarea placeholder="Any specific requirements or questions?" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3} />
                                </div>
                                <button type="submit" className="submit-btn" style={{ background: model.color }}>
                                    Request Quote →
                                </button>
                            </form>
                        </motion.div>
                    ) : (
                        <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="success-state">
                            <div className="success-icon" style={{ background: model.color + "22", color: model.color }}>✓</div>
                            <h2>Quote Requested!</h2>
                            <p>Thank you, {form.name}. Our team will contact you at <strong>{form.email}</strong> within 24 hours with pricing details for your {model.name}.</p>
                            <button onClick={onClose} className="submit-btn" style={{ background: model.color }}>Close</button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </motion.div>
    );
}

// ─── Model Card ────────────────────────────────────────────────────────────────
function ModelCard({ model, index }: { model: any; index: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });
    const [hovered, setHovered] = useState(false);
    const lowestPrice = Math.min(...model.variants.map((v: any) => v.startingPriceUSD));
    const fastestVariant = model.variants.reduce((a: any, b: any) => a.acceleration0to100s < b.acceleration0to100s ? a : b);
    const bestRange = Math.max(...model.variants.map((v: any) => v.rangeKm));
    const navigate = useNavigate();

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 48 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="model-card"
            onClick={() => navigate(`/models/${model.id}`)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{ "--accent": model.color, "--accent-light": model.accentColor } as any}
        >
            <motion.div
                className="card-glow"
                animate={{ opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                style={{ background: `radial-gradient(ellipse at 50% 0%, ${model.color}20, transparent 70%)` }}
            />

            <div className="card-top">
                <div className="card-badges">
                    <span className="series-badge" style={{ background: SERIES_COLORS[model.series as keyof typeof SERIES_COLORS] + "20", color: SERIES_COLORS[model.series as keyof typeof SERIES_COLORS], borderColor: SERIES_COLORS[model.series as keyof typeof SERIES_COLORS] + "40" }}>
                        {model.series}
                    </span>
                    <span className="body-badge">{model.bodyType}</span>
                </div>
                <div className="region-badge">
                    <span className="region-dot" style={{ background: model.color }} />
                    Mostly found in {model.topRegion}
                </div>
            </div>

            <div className="card-image-wrap">
                <motion.img
                    src={model.image}
                    alt={model.name}
                    className="card-img"
                    animate={{ scale: hovered ? 1.06 : 1 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    onError={(e: any) => { (e.target as HTMLImageElement).style.opacity = "0.3"; }}
                />
                <div className="card-img-overlay" style={{ background: `linear-gradient(to top, #0a0a0f 30%, transparent)` }} />
            </div>

            <div className="card-body">
                <div className="card-name-row">
                    <h3 className="card-name">{model.name}</h3>
                    <span className="card-year">{model.launched}</span>
                </div>
                <p className="card-tagline">{model.tagline}</p>

                <div className="card-stats">
                    <div className="stat">
                        <span className="stat-val">{fastestVariant.acceleration0to100s}s</span>
                        <span className="stat-lbl">0–100</span>
                    </div>
                    <div className="stat-divider" />
                    <div className="stat">
                        <span className="stat-val">{bestRange}</span>
                        <span className="stat-lbl">km range</span>
                    </div>
                    <div className="stat-divider" />
                    <div className="stat">
                        <span className="stat-val">{fastestVariant.powerHp}</span>
                        <span className="stat-lbl">max HP</span>
                    </div>
                </div>

                <div className="card-footer">
                    <div className="card-price">
                        <span className="price-from">From</span>
                        <span className="price-val" style={{ color: model.color }}>{fmt(lowestPrice)}</span>
                    </div>
                    <motion.div
                        className="card-cta"
                        style={{ background: model.color }}
                        animate={{ scale: hovered ? 1.05 : 1 }}
                        transition={{ duration: 0.2 }}
                    >
                        Explore →
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}

// ─── All Models Page ───────────────────────────────────────────────────────────
function AllModelsPage() {
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

    const filters = ["All", "Ocean", "Dynasty", "Yangwang", "Sedan", "SUV", "Hatchback", "Supercar"];
    const filtered = MODELS.filter(m => {
        const matchFilter = filter === "All" || m.series === filter || m.bodyType === filter;
        const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.segment.toLowerCase().includes(search.toLowerCase());
        return matchFilter && matchSearch;
    });

    return (
        <div className="page">
            {/* Hero */}
            <div ref={heroRef} className="hero-section">
                <motion.div className="hero-bg" style={{ y: heroY }} />
                <motion.div className="hero-content" style={{ opacity: heroOpacity }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="hero-eyebrow"
                    >
                        Build Your Tomorrow
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="hero-title"
                    >
                        The BYD<br />
                        <span className="hero-title-accent">Electric</span> Lineup
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="hero-sub"
                    >
                        {MODELS.length} models. Every category. Fully electric.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.55 }}
                        className="hero-stats-row"
                    >
                        {[["10+", "Global Models"], ["100+", "Countries"], ["#1", "EV Sales 2024"]].map(([v, l]) => (
                            <div key={l} className="hero-stat">
                                <span className="hero-stat-val">{v}</span>
                                <span className="hero-stat-lbl">{l}</span>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>
                <div className="hero-scroll-hint">
                    <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>↓</motion.div>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="filter-bar-wrap">
                <div className="filter-bar">
                    <div className="filter-chips">
                        {filters.map(f => (
                            <motion.button
                                key={f}
                                className={`filter-chip ${filter === f ? "active" : ""}`}
                                onClick={() => setFilter(f)}
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                                layout
                            >
                                {filter === f && (
                                    <motion.span
                                        layoutId="filter-pill"
                                        className="filter-pill-bg"
                                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <span className="filter-chip-text">{f}</span>
                            </motion.button>
                        ))}
                    </div>
                    <div className="search-wrap">
                        <span className="search-icon">⌕</span>
                        <input
                            className="search-input"
                            placeholder="Search models..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="models-section">
                <motion.div layout className="models-grid">
                    <AnimatePresence>
                        {filtered.map((m, i) => (
                            <ModelCard key={m.id} model={m} index={i} />
                        ))}
                    </AnimatePresence>
                </motion.div>
                {filtered.length === 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="empty-state">
                        <span style={{ fontSize: 48 }}>🔍</span>
                        <p>No models match your filter.</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

// ─── Individual Model Page ─────────────────────────────────────────────────────
function ModelPage({ model, onBack }: { model: any; onBack: () => void }) {
    const [activeVariant, setActiveVariant] = useState(0);
    const [activeGallery, setActiveGallery] = useState(0);
    const [quoteOpen, setQuoteOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("overview");
    const selectedVariant = model.variants[activeVariant];
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    useEffect(() => { window.scrollTo(0, 0); }, [model.id]);

    const tabs = ["overview", "specs", "features"];

    return (
        <div className="page model-page">
            {/* Back Nav */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="back-nav"
            >
                <button className="back-btn" onClick={onBack}>
                    ← All Models
                </button>
                <div className="nav-breadcrumb">
                    <span className="series-badge-sm" style={{ color: SERIES_COLORS[model.series as keyof typeof SERIES_COLORS] }}>
                        {model.series} Series
                    </span>
                    <span className="breadcrumb-sep">/</span>
                    <span>{model.name}</span>
                </div>
            </motion.div>

            {/* Hero Section */}
            <div ref={heroRef} className="model-hero">
                <motion.div className="model-hero-bg" style={{ scale: heroScale }}>
                    <img src={model.gallery[activeGallery]} alt={model.name} className="model-hero-img" />
                    <div className="model-hero-overlay" style={{ background: `linear-gradient(to right, rgba(10,10,15,0.92) 35%, rgba(10,10,15,0.3) 100%)` }} />
                </motion.div>

                <motion.div style={{ opacity: heroOpacity }} className="model-hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                    >
                        <div className="model-hero-series" style={{ color: model.color }}>
                            ◆ {model.series} Series
                        </div>
                        <h1 className="model-hero-name">{model.name}</h1>
                        <p className="model-hero-tagline">"{model.tagline}"</p>
                        <div className="model-hero-badges">
                            <span className="mbadge" style={{ borderColor: model.color + "60", color: model.color }}>{model.bodyType}</span>
                            <span className="mbadge">{model.segment}</span>
                            <span className="mbadge">Since {model.launched}</span>
                            <span className="region-badge-hero">
                                <span style={{ background: model.color, width: 6, height: 6, borderRadius: "50%", display: "inline-block", marginRight: 6 }} />
                                Mostly in {model.topRegion}
                            </span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.25 }}
                        className="model-hero-price-block"
                    >
                        <div className="mhp-label">Starting from</div>
                        <div className="mhp-price" style={{ color: model.color }}>
                            {fmt(Math.min(...model.variants.map((v: any) => v.startingPriceUSD)))}
                        </div>
                        <motion.button
                            className="quote-btn"
                            style={{ background: model.color }}
                            onClick={() => setQuoteOpen(true)}
                            whileHover={{ scale: 1.04, filter: "brightness(1.1)" }}
                            whileTap={{ scale: 0.97 }}
                        >
                            Get a Quote →
                        </motion.button>
                        <button className="test-drive-btn" style={{ borderColor: model.color + "60", color: model.color }}>
                            Book a Test Drive
                        </button>
                    </motion.div>
                </motion.div>

                {/* Gallery thumbnails */}
                <div className="gallery-thumbs">
                    {model.gallery.map((img: string, i: number) => (
                        <motion.button
                            key={i}
                            className={`thumb-btn ${activeGallery === i ? "active" : ""}`}
                            style={activeGallery === i ? { borderColor: model.color } : {}}
                            onClick={() => setActiveGallery(i)}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <img src={img} alt="" />
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Quick Stats Bar */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="quick-stats-bar"
                style={{ borderTopColor: model.color }}
            >
                {[
                    { label: "0–100 km/h", value: `${selectedVariant.acceleration0to100s}s` },
                    { label: "Top Speed", value: `${selectedVariant.topSpeedKmh} km/h` },
                    { label: "Range", value: `${selectedVariant.rangeKm} km` },
                    { label: "Power", value: `${selectedVariant.powerHp} hp` },
                    { label: "Torque", value: `${selectedVariant.torqueNm} Nm` },
                    { label: "Battery", value: `${selectedVariant.batteryKwh} kWh` },
                ].map((s, i) => (
                    <motion.div
                        key={s.label}
                        className="qs-item"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 + i * 0.05 }}
                    >
                        <span className="qs-val" style={{ color: model.color }}>{s.value}</span>
                        <span className="qs-lbl">{s.label}</span>
                    </motion.div>
                ))}
            </motion.div>

            {/* Main Content */}
            <div className="model-content">
                {/* Variant Selector */}
                <div className="variant-section">
                    <h2 className="section-title">Choose Your Variant</h2>
                    <div className="variant-grid">
                        {model.variants.map((v: any, i: number) => (
                            <motion.button
                                key={v.name}
                                className={`variant-card ${activeVariant === i ? "active" : ""}`}
                                style={activeVariant === i ? { borderColor: model.color, background: model.color + "12" } : {}}
                                onClick={() => setActiveVariant(i)}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                layout
                            >
                                {activeVariant === i && (
                                    <motion.div className="variant-selected-dot" style={{ background: model.color }} layoutId="selected-dot" />
                                )}
                                <div className="vc-header">
                                    <span className="vc-name">{v.name}</span>
                                    <span className="vc-drive" style={{ background: model.color + "22", color: model.color }}>{v.drivetrain}</span>
                                </div>
                                <div className="vc-price" style={{ color: model.color }}>{fmt(v.startingPriceUSD)}</div>
                                <div className="vc-stats">
                                    <span>{v.acceleration0to100s}s 0–100</span>
                                    <span>·</span>
                                    <span>{v.rangeKm} km</span>
                                    <span>·</span>
                                    <span>{v.powerHp} hp</span>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Tabs */}
                <div className="tabs-section">
                    <div className="tabs-header">
                        {tabs.map(t => (
                            <button
                                key={t}
                                className={`tab-btn ${activeTab === t ? "active" : ""}`}
                                style={activeTab === t ? { color: model.color, borderBottomColor: model.color } : {}}
                                onClick={() => setActiveTab(t)}
                            >
                                {t.charAt(0).toUpperCase() + t.slice(1)}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.3 }}
                            className="tab-content"
                        >
                            {activeTab === "overview" && (
                                <div className="overview-grid">
                                    <div className="overview-desc">
                                        <h3>About the {model.name}</h3>
                                        <p>{model.description}</p>
                                        <div className="overview-meta-row">
                                            <div className="meta-item">
                                                <span className="meta-label">Series</span>
                                                <span className="meta-val" style={{ color: SERIES_COLORS[model.series as keyof typeof SERIES_COLORS] }}>{model.series}</span>
                                            </div>
                                            <div className="meta-item">
                                                <span className="meta-label">Segment</span>
                                                <span className="meta-val">{model.segment}</span>
                                            </div>
                                            <div className="meta-item">
                                                <span className="meta-label">Seating</span>
                                                <span className="meta-val">{model.seatingCapacity} seats</span>
                                            </div>
                                            <div className="meta-item">
                                                <span className="meta-label">Boot</span>
                                                <span className="meta-val">{model.trunkLiters} L</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="dimensions-block">
                                        <h3>Dimensions</h3>
                                        <div className="dim-grid">
                                            {[
                                                ["Length", model.dimensions.length, "mm"],
                                                ["Width", model.dimensions.width, "mm"],
                                                ["Height", model.dimensions.height, "mm"],
                                                ["Wheelbase", model.dimensions.wheelbase, "mm"]
                                            ].map(([l, v, u]) => (
                                                <div key={l} className="dim-item">
                                                    <div className="dim-bar-wrap">
                                                        <motion.div
                                                            className="dim-bar"
                                                            style={{ background: model.color }}
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${Math.min(100, (v / 5500) * 100)}%` }}
                                                            transition={{ duration: 0.8, ease: "easeOut" }}
                                                        />
                                                    </div>
                                                    <div className="dim-label-row">
                                                        <span className="dim-l">{l}</span>
                                                        <span className="dim-v" style={{ color: model.color }}>{v.toLocaleString()} {u}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "specs" && (
                                <div className="specs-grid">
                                    {[
                                        ["Drivetrain", selectedVariant.drivetrain],
                                        ["Battery", `${selectedVariant.batteryKwh} kWh`],
                                        ["Power", `${selectedVariant.powerHp} hp (${Math.round(selectedVariant.powerHp * 0.7457)} kW)`],
                                        ["Torque", `${selectedVariant.torqueNm} Nm`],
                                        ["0–100 km/h", `${selectedVariant.acceleration0to100s} seconds`],
                                        ["Top Speed", `${selectedVariant.topSpeedKmh} km/h`],
                                        ["Range", `${selectedVariant.rangeKm} km (${selectedVariant.rangeStandard})`],
                                        ["AC Charging", `Up to ${model.variants[activeVariant].batteryKwh > 40 ? "11" : "6.6"} kW`],
                                        ["DC Charging", `Up to ${selectedVariant.chargingDcKw} kW`],
                                        ["Seating", `${model.seatingCapacity} seats`],
                                        ["Boot Space", `${model.trunkLiters} L`],
                                        ["Launched", model.launched],
                                    ].map(([label, value], i) => (
                                        <motion.div
                                            key={label}
                                            className="spec-row"
                                            initial={{ opacity: 0, x: -16 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.04 }}
                                            style={{ borderLeftColor: i % 2 === 0 ? model.color + "60" : "transparent" }}
                                        >
                                            <span className="spec-label">{label}</span>
                                            <span className="spec-value" style={{ color: model.color }}>{value}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {activeTab === "features" && (
                                <div className="features-list">
                                    {model.keyFeatures.map((f: string, i: number) => (
                                        <motion.div
                                            key={f}
                                            className="feature-item"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.06 }}
                                        >
                                            <span className="feature-dot" style={{ background: model.color }} />
                                            <span className="feature-text">{f}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* CTA Section */}
                <motion.div
                    className="cta-section"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    style={{ borderColor: model.color + "30", background: `linear-gradient(135deg, ${model.color}08, ${model.color}18)` }}
                >
                    <div className="cta-text">
                        <h2 className="cta-title">Ready to drive the future?</h2>
                        <p className="cta-sub">The {model.name} starts from <strong style={{ color: model.color }}>{fmt(Math.min(...model.variants.map((v: any) => v.startingPriceUSD)))}</strong>. Request a personalised quote today.</p>
                    </div>
                    <div className="cta-actions">
                        <motion.button
                            className="quote-btn-large"
                            style={{ background: model.color }}
                            onClick={() => setQuoteOpen(true)}
                            whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
                            whileTap={{ scale: 0.97 }}
                        >
                            Get a Quote →
                        </motion.button>
                        <button className="test-drive-btn-large" style={{ borderColor: model.color + "60", color: model.color }}>
                            Book Test Drive
                        </button>
                    </div>
                </motion.div>
            </div>

            <AnimatePresence>
                {quoteOpen && (
                    <QuoteModal model={model} variant={activeVariant} onClose={() => setQuoteOpen(false)} />
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
    const [selectedModel, setSelectedModel] = useState(null);

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #0a0a0f;
          color: #e8e8f0;
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
          min-height: 100vh;
        }

        /* ── HERO ── */
        .hero-section {
          position: relative;
          min-height: 92vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 80px 40px 40px;
        }
        .hero-bg {
          position: absolute;
          inset: -10%;
          background:
            radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99, 102, 241, 0.18) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 80%, rgba(14, 165, 233, 0.12) 0%, transparent 60%),
            #0a0a0f;
          will-change: transform;
        }
        .hero-content {
          text-align: center;
          position: relative;
          z-index: 2;
          max-width: 800px;
        }
        .hero-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: #6366f1;
          margin-bottom: 20px;
        }
        .hero-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(72px, 12vw, 148px);
          line-height: 0.92;
          color: #f0f0fa;
          letter-spacing: -1px;
          margin-bottom: 24px;
        }
        .hero-title-accent {
          -webkit-text-stroke: 2px #6366f1;
          color: transparent;
        }
        .hero-sub {
          font-size: 16px;
          color: #9090b0;
          margin-bottom: 48px;
          letter-spacing: 0.5px;
        }
        .hero-stats-row {
          display: flex;
          gap: 40px;
          justify-content: center;
        }
        .hero-stat { text-align: center; }
        .hero-stat-val {
          display: block;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 36px;
          color: #f0f0fa;
          line-height: 1;
        }
        .hero-stat-lbl {
          font-size: 11px;
          color: #606080;
          letter-spacing: 2px;
          text-transform: uppercase;
        }
        .hero-scroll-hint {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 20px;
          color: #404060;
          z-index: 2;
        }

        /* ── FILTER BAR ── */
        .filter-bar-wrap {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(10, 10, 15, 0.88);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding: 14px 40px;
        }
        .filter-bar {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        .filter-chips {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          flex: 1;
        }
        .filter-chip {
          position: relative;
          padding: 7px 16px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.1);
          background: transparent;
          color: #8080a0;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: color 0.2s;
          overflow: hidden;
        }
        .filter-chip.active { color: #f0f0fa; border-color: transparent; }
        .filter-pill-bg {
          position: absolute;
          inset: 0;
          background: rgba(99, 102, 241, 0.25);
          border: 1px solid rgba(99, 102, 241, 0.5);
          border-radius: 999px;
          z-index: -1;
        }
        .filter-chip-text { position: relative; z-index: 1; }
        .search-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .search-icon {
          position: absolute;
          left: 12px;
          color: #5050708;
          font-size: 18px;
          color: #505070;
          pointer-events: none;
        }
        .search-input {
          padding: 8px 12px 8px 34px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
          color: #e8e8f0;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          outline: none;
          width: 200px;
          transition: border-color 0.2s, background 0.2s;
        }
        .search-input:focus {
          border-color: rgba(99,102,241,0.5);
          background: rgba(99,102,241,0.06);
        }
        .search-input::placeholder { color: #505070; }

        /* ── MODELS GRID ── */
        .models-section {
          padding: 48px 40px 80px;
          max-width: 1400px;
          margin: 0 auto;
        }
        .models-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
        .empty-state {
          text-align: center;
          padding: 80px 20px;
          color: #6060808;
        }

        /* ── MODEL CARD ── */
        .model-card {
          position: relative;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.07);
          background: rgba(255,255,255,0.03);
          cursor: pointer;
          overflow: hidden;
          transition: border-color 0.3s;
        }
        .model-card:hover {
          border-color: rgba(255,255,255,0.14);
        }
        .card-glow {
          position: absolute;
          inset: -1px;
          border-radius: 20px;
          pointer-events: none;
          z-index: 0;
        }
        .card-top {
          position: absolute;
          top: 14px;
          left: 14px;
          right: 14px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          z-index: 10;
        }
        .card-badges { display: flex; gap: 6px; flex-wrap: wrap; }
        .series-badge {
          font-size: 10px;
          font-family: 'DM Mono', monospace;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid;
          backdrop-filter: blur(8px);
          background: rgba(0,0,0,0.4);
        }
        .body-badge {
          font-size: 10px;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.15);
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(8px);
          color: #9090b0;
        }
        .region-badge {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 10px;
          color: #b0b0c8;
          background: rgba(0,0,0,0.55);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 4px 10px;
          border-radius: 999px;
          backdrop-filter: blur(8px);
          white-space: nowrap;
        }
        .region-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .card-image-wrap {
          position: relative;
          height: 200px;
          overflow: hidden;
          background: #12121a;
        }
        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.5s ease;
        }
        .card-img-overlay {
          position: absolute;
          inset: 0;
        }
        .card-body {
          padding: 20px;
          position: relative;
          z-index: 1;
        }
        .card-name-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 4px;
        }
        .card-name {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 28px;
          letter-spacing: 1px;
          color: #f0f0fa;
        }
        .card-year {
          font-size: 11px;
          color: #505070;
          font-family: 'DM Mono', monospace;
        }
        .card-tagline {
          font-size: 12px;
          color: #7070908;
          color: #707090;
          margin-bottom: 16px;
          font-style: italic;
        }
        .card-stats {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 0;
          border-top: 1px solid rgba(255,255,255,0.06);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          margin-bottom: 16px;
        }
        .stat { text-align: center; flex: 1; }
        .stat-val {
          display: block;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 22px;
          color: #f0f0fa;
          line-height: 1.1;
        }
        .stat-lbl {
          font-size: 10px;
          color: #505070;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        .stat-divider {
          width: 1px;
          height: 28px;
          background: rgba(255,255,255,0.08);
        }
        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .price-from {
          display: block;
          font-size: 10px;
          color: #505070;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .price-val {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 24px;
          letter-spacing: 1px;
        }
        .card-cta {
          padding: 8px 18px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 500;
          color: #fff;
          cursor: pointer;
        }

        /* ── MODEL PAGE ── */
        .back-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 16px 40px;
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(10,10,15,0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .back-btn {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          color: #c0c0d8;
          padding: 8px 16px;
          border-radius: 999px;
          font-size: 13px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.2s, color 0.2s;
        }
        .back-btn:hover { background: rgba(255,255,255,0.1); color: #f0f0fa; }
        .nav-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #606080;
        }
        .series-badge-sm {
          font-size: 11px;
          font-family: 'DM Mono', monospace;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }
        .breadcrumb-sep { color: #303050; }

        /* ── MODEL HERO ── */
        .model-hero {
          position: relative;
          min-height: 90vh;
          display: flex;
          align-items: flex-end;
          overflow: hidden;
          padding-top: 64px;
        }
        .model-hero-bg {
          position: absolute;
          inset: 0;
          will-change: transform;
        }
        .model-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 40%;
        }
        .model-hero-overlay {
          position: absolute;
          inset: 0;
        }
        .model-hero-content {
          position: relative;
          z-index: 10;
          width: 100%;
          padding: 40px 60px 120px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 40px;
          flex-wrap: wrap;
        }
        .model-hero-series {
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .model-hero-name {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(56px, 8vw, 120px);
          line-height: 0.9;
          color: #f0f0fa;
          letter-spacing: 2px;
          margin-bottom: 12px;
        }
        .model-hero-tagline {
          font-size: 16px;
          color: #9090b0;
          font-style: italic;
          margin-bottom: 20px;
        }
        .model-hero-badges {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          align-items: center;
        }
        .mbadge {
          font-size: 11px;
          padding: 5px 12px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.15);
          color: #b0b0c8;
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(8px);
          font-family: 'DM Mono', monospace;
          letter-spacing: 0.5px;
        }
        .region-badge-hero {
          display: flex;
          align-items: center;
          font-size: 11px;
          padding: 5px 12px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.15);
          color: #c0c0d8;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(8px);
          font-family: 'DM Mono', monospace;
          letter-spacing: 0.5px;
        }
        .model-hero-price-block { text-align: right; }
        .mhp-label {
          font-size: 11px;
          color: #606080;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 4px;
        }
        .mhp-price {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 52px;
          line-height: 1;
          margin-bottom: 20px;
          letter-spacing: 2px;
        }
        .quote-btn {
          display: block;
          width: 100%;
          padding: 14px 32px;
          border-radius: 999px;
          border: none;
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          margin-bottom: 10px;
          white-space: nowrap;
        }
        .test-drive-btn {
          display: block;
          width: 100%;
          padding: 12px 32px;
          border-radius: 999px;
          border: 1px solid;
          background: transparent;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          text-align: center;
        }
        .gallery-thumbs {
          position: absolute;
          bottom: 32px;
          right: 60px;
          display: flex;
          gap: 8px;
          z-index: 20;
        }
        .thumb-btn {
          width: 72px;
          height: 48px;
          border-radius: 8px;
          overflow: hidden;
          border: 2px solid rgba(255,255,255,0.15);
          cursor: pointer;
          background: #12121a;
          transition: border-color 0.2s;
          padding: 0;
        }
        .thumb-btn.active { border-width: 2px; }
        .thumb-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* ── QUICK STATS BAR ── */
        .quick-stats-bar {
          background: rgba(255,255,255,0.03);
          border-top: 2px solid;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          display: flex;
          justify-content: space-around;
          padding: 24px 40px;
          flex-wrap: wrap;
          gap: 16px;
        }
        .qs-item { text-align: center; }
        .qs-val {
          display: block;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 32px;
          letter-spacing: 1px;
          line-height: 1;
        }
        .qs-lbl {
          font-size: 11px;
          color: #505070;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        /* ── MODEL CONTENT ── */
        .model-content {
          max-width: 1100px;
          margin: 0 auto;
          padding: 60px 40px 80px;
        }
        .section-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 36px;
          letter-spacing: 2px;
          color: #f0f0fa;
          margin-bottom: 24px;
        }
        .variant-section { margin-bottom: 60px; }
        .variant-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 16px;
        }
        .variant-card {
          position: relative;
          padding: 20px;
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
          text-align: left;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: border-color 0.2s, background 0.2s;
          overflow: hidden;
        }
        .variant-selected-dot {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .vc-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }
        .vc-name {
          font-size: 14px;
          font-weight: 500;
          color: #d0d0e8;
          flex: 1;
          margin-right: 8px;
        }
        .vc-drive {
          font-size: 10px;
          padding: 3px 8px;
          border-radius: 999px;
          font-family: 'DM Mono', monospace;
          font-weight: 500;
          white-space: nowrap;
        }
        .vc-price {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 28px;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }
        .vc-stats {
          display: flex;
          gap: 6px;
          font-size: 11px;
          color: #606080;
          flex-wrap: wrap;
        }

        /* ── TABS ── */
        .tabs-section { margin-bottom: 60px; }
        .tabs-header {
          display: flex;
          gap: 0;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          margin-bottom: 32px;
        }
        .tab-btn {
          padding: 12px 24px;
          border: none;
          border-bottom: 2px solid transparent;
          background: transparent;
          color: #606080;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
          text-transform: capitalize;
          letter-spacing: 0.5px;
        }
        .tab-btn.active { font-weight: 500; }
        .tab-content { min-height: 300px; }

        /* Overview */
        .overview-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }
        @media (max-width: 700px) {
          .overview-grid { grid-template-columns: 1fr; }
        }
        .overview-desc h3, .dimensions-block h3 {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 22px;
          letter-spacing: 2px;
          color: #d0d0e8;
          margin-bottom: 16px;
        }
        .overview-desc p {
          font-size: 15px;
          color: #8080a0;
          line-height: 1.7;
          margin-bottom: 24px;
        }
        .overview-meta-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .meta-item {
          padding: 12px 16px;
          border-radius: 12px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
        }
        .meta-label {
          display: block;
          font-size: 10px;
          color: #505070;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 4px;
        }
        .meta-val {
          font-size: 15px;
          font-weight: 500;
          color: #d0d0e8;
        }
        .dim-grid { display: flex; flex-direction: column; gap: 14px; }
        .dim-bar-wrap {
          height: 3px;
          background: rgba(255,255,255,0.06);
          border-radius: 999px;
          overflow: hidden;
          margin-bottom: 6px;
        }
        .dim-bar { height: 100%; border-radius: 999px; }
        .dim-label-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .dim-l { font-size: 13px; color: #606080; }
        .dim-v { font-size: 14px; font-weight: 500; font-family: 'DM Mono', monospace; }

        /* Specs */
        .specs-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
        }
        @media (max-width: 600px) { .specs-grid { grid-template-columns: 1fr; } }
        .spec-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 16px;
          border-left: 2px solid transparent;
          background: rgba(255,255,255,0.02);
          border-radius: 8px;
          margin-bottom: 2px;
        }
        .spec-label { font-size: 13px; color: #707090; }
        .spec-value { font-size: 14px; font-weight: 500; font-family: 'DM Mono', monospace; }

        /* Features */
        .features-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        @media (max-width: 600px) { .features-list { grid-template-columns: 1fr; } }
        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 16px;
          border-radius: 12px;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.06);
        }
        .feature-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 5px;
        }
        .feature-text { font-size: 14px; color: #9090b0; line-height: 1.5; }

        /* CTA */
        .cta-section {
          border-radius: 24px;
          border: 1px solid;
          padding: 48px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
        }
        .cta-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 40px;
          letter-spacing: 2px;
          color: #f0f0fa;
          margin-bottom: 10px;
        }
        .cta-sub { font-size: 15px; color: #8080a0; line-height: 1.6; max-width: 500px; }
        .cta-actions { display: flex; flex-direction: column; gap: 10px; min-width: 220px; }
        .quote-btn-large {
          padding: 16px 36px;
          border-radius: 999px;
          border: none;
          color: #fff;
          font-size: 16px;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          white-space: nowrap;
        }
        .test-drive-btn-large {
          padding: 14px 36px;
          border-radius: 999px;
          border: 1px solid;
          background: transparent;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          text-align: center;
        }

        /* ── MODAL ── */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.75);
          backdrop-filter: blur(12px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .modal-box {
          background: #14141e;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 24px;
          padding: 40px;
          width: 100%;
          max-width: 520px;
          position: relative;
          max-height: 90vh;
          overflow-y: auto;
        }
        .modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          color: #c0c0d8;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .modal-header { margin-bottom: 28px; }
        .modal-car-badge {
          display: inline-flex;
          padding: 4px 12px;
          border-radius: 999px;
          border: 1px solid;
          margin-bottom: 12px;
        }
        .modal-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 40px;
          color: #f0f0fa;
          letter-spacing: 2px;
          margin-bottom: 4px;
        }
        .modal-subtitle { font-size: 14px; color: #7070908; color: #707090; margin-bottom: 12px; }
        .modal-price-row { display: flex; align-items: baseline; gap: 10px; }
        .modal-price {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 32px;
          letter-spacing: 1px;
        }
        .modal-price-label { font-size: 12px; color: #606080; }
        .quote-form {}
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
        .form-group { display: flex; flex-direction: column; gap: 6px; }
        .form-group.full-width { margin-bottom: 14px; }
        .form-group label { font-size: 12px; color: #707090; letter-spacing: 0.5px; }
        .form-group input, .form-group textarea {
          padding: 11px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
          color: #e8e8f0;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s;
          resize: vertical;
        }
        .form-group input:focus, .form-group textarea:focus { border-color: rgba(255,255,255,0.3); }
        .form-group input::placeholder, .form-group textarea::placeholder { color: #404060; }
        .submit-btn {
          width: 100%;
          padding: 14px;
          border-radius: 999px;
          border: none;
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          margin-top: 4px;
        }
        .success-state {
          text-align: center;
          padding: 20px 0;
        }
        .success-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          margin: 0 auto 20px;
        }
        .success-state h2 {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 36px;
          color: #f0f0fa;
          margin-bottom: 12px;
          letter-spacing: 2px;
        }
        .success-state p {
          font-size: 14px;
          color: #8080a0;
          line-height: 1.6;
          margin-bottom: 24px;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 768px) {
          .hero-section { padding: 80px 20px 40px; }
          .filter-bar-wrap { padding: 12px 20px; }
          .models-section { padding: 32px 20px 60px; }
          .model-hero-content { padding: 20px 24px 100px; flex-direction: column; gap: 20px; }
          .model-hero-price-block { text-align: left; }
          .gallery-thumbs { right: 24px; }
          .model-content { padding: 40px 20px 60px; }
          .quick-stats-bar { padding: 20px; gap: 12px; }
          .cta-section { padding: 32px 24px; }
          .back-nav { padding: 12px 20px; }
          .form-grid { grid-template-columns: 1fr; }
          .modal-box { padding: 28px 20px; }
        }
      `}</style>

            <AnimatePresence mode="wait">
                {selectedModel ? (
                    <motion.div
                        key="model"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <ModelPage model={selectedModel} onBack={() => setSelectedModel(null)} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="all"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <AllModelsPage />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}