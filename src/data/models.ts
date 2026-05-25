import type { BYDModel } from '../pages/AllModelsPage';

export const MODELS: BYDModel[] = [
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
        image: "https://www.byd.com/material/byd-site/ng/seagull/product-detail/pc/8-banner.jpg",
        gallery: [
            "https://www.byd.com/material/byd-site/ng/seagull/product-detail/pc/4-banner.jpg",
            "https://www.byd.com/material/byd-site/ng/seagull/product-detail/pc/3-banner.jpg",
            "https://www.byd.com/material/byd-site/ng/seagull/product-detail/pc/6-banner.jpg",
            "https://www.byd.com/material/byd-site/ng/seagull/product-detail/pc/5-banner.jpg",
            "https://www.byd.com/material/byd-site/ng/seagull/product-detail/pc/7-banner.jpg"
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
        image: "https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/l/Dolphin-exterior-01-l.jpg",
        gallery: [
            "https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/l/Dolphin-exterior-04-SurfingblueUrbangrey-l.jpg",
            "https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/l/Dolphin-interior-01-blue-l.jpg",
            "https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/xl/Dolphin-interior-03-xl.jpg",
            "https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/l/Dolphin-interior-04-l.jpg",
            "https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/l/Dolphin-interior-05-l.jpg",
            "https://www.byd.com/material/byd-site/eu/electric-cars/dolphin/l/Dolphin-interior-09-l.jpg",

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
        image: "https://www.byd.com/material/byd-site/rw/product/atto3/Banner4-PC.jpg",
        gallery: [
            "https://www.byd.com/material/byd-site/rw/product/atto3/mbbc/a5.jpg",
            "https://www.byd.com/material/byd-site/rw/product/atto3/6(1).jpg",
            "https://www.byd.com/material/byd-site/rw/product/atto3/atto3_v2/Section03_PC.jpg",
            "https://www.byd.com/material/byd-site/rw/product/atto3/atto3_v2/Section09_PC.jpg",
            "https://www.byd.com/material/byd-site/rw/product/atto3/F10%20(1).jpg"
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
        image: "https://www.byd.com/material/byd-site/eu/product/seal/pc/section02.jpg",
        gallery: [
            "https://www.byd.com/material/byd-site/eu/product/seal/pc/section01.jpg",
            "https://www.byd.com/material/byd-site/eu/product/seal/pc/section03.jpg",
            "https://www.byd.com/material/byd-site/eu/product/seal/pc/section04.jpg",
            "https://www.byd.com/material/byd-site/eu/product/seal/pc/section05.jpg",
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
        image: "https://www.byd.com/material/byd-site/eu-v3/model/sealion7/pc/charge/charging.webp",
        gallery: [
            "https://www.byd.com/material/byd-site/eu-v3/model/sealion7/pc/connectivity/1.webp",
            "https://www.byd.com/material/byd-site/eu-v3/model/sealion7/pc/exterior-gallery/white/1.webp",
            "https://www.byd.com/material/byd-site/eu-v3/model/sealion7/pc/exterior-gallery/white/2.webp",
            "https://www.byd.com/material/byd-site/eu-v3/model/sealion7/pc/interior/2.webp",
            "https://www.byd.com/material/byd-site/eu-v3/model/sealion7/pc/interior/1.webp"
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
        image: "https://www.byd.com/material/byd-site/en/product/han/performance/han1.jpg",
        gallery: [
            "https://www.byd.com/material/byd-site/en/product/han/ext/HAN%20exterior%20AWD.jpg",
            "https://www.byd.com/material/byd-site/en/product/han/ext/cuerpo-lateral.jpg",
            "https://www.byd.com/material/byd-site/en/product/han/int/interior%20han.jpg",
            "https://www.byd.com/material/byd-site/en/product/han/ext/exterior.jpg",
            "https://www.byd.com/material/byd-site/en/product/han/ext/EXTERIOR%20SPEC.jpg"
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
        image: "https://www.byd.com/material/byd-site/eu/product/tang-2024/l/Tang2024-driving-01-l.jpg",
        gallery: [
            "https://www.byd.com/material/byd-site/eu/product/tang-2024/l/Tang2024-1stBanner-l.jpg",
            "https://www.byd.com/material/byd-site/eu/product/tang-2024/l/Tang2024-exterior-01-l.jpg",
            "https://www.byd.com/material/byd-site/eu/product/tang-2024/l/Tang2024-interior-01-space-l.jpg",
            "https://www.byd.com/material/byd-site/eu/product/tang-2024/l/Tang2024-interior-02-l.jpg",
            "https://www.byd.com/material/byd-site/eu/product/tang-2024/xl/Tang2024-safety-01-xl.jpg",
            "https://www.byd.com/material/byd-site/eu/product/tang-2024/l/Tang2024-charging-01-l.jpg"
        ],
        dimensions: { length: 4870, width: 1950, height: 1745, wheelbase: 2820 }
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
        image: "https://www.yangwangauto.com/material/yangwang-overseas/middle-east-and-africa/common/u9-xtreme/2-pc.jpg",
        gallery: [
            "https://www.yangwangauto.com/material/yangwang-overseas/middle-east-and-africa/common/u9-xtreme/4-pc.jpg",
            "https://www.yangwangauto.com/material/yangwang-overseas/middle-east-and-africa/common/u9-xtreme/tec/c1-pc.png",
            "https://www.yangwangauto.com/material/yangwang-overseas/middle-east-and-africa/common/u9-xtreme/3-2-pc.jpg",
            "https://www.yangwangauto.com/material/yangwang-overseas/middle-east-and-africa/common/u9-xtreme/10-4-pc.jpg"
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
        image: "https://www.byd.com/material/byd-site/eu/eu-seal/img/pc/colors/white_1440.jpg",
        gallery: [
            "https://www.byd.com/material/byd-site/eu/eu-seal/img/pc/colors/blue_1440.jpg",
            "https://www.byd.com/material/byd-site/eu/eu-seal/img/pc/section06_1440.jpg",
            "https://www.byd.com/material/byd-site/eu/eu-seal/img/pc/section09_1440.jpg",
            "https://www.byd.com/material/byd-site/eu/eu-seal/img/pc/section10_1440.jpg",
            "https://www.byd.com/material/byd-site/eu/eu-seal/img/pc/section11_1440.jpg",
            "https://www.byd.com/material/byd-site/eu/eu-seal/img/pc/section13_1440.jpg",
            "https://www.byd.com/material/byd-site/eu/eu-seal/img/pc/section16_1440.jpg"
        ],
        dimensions: { length: 4785, width: 1890, height: 1668, wheelbase: 2785 }
    }
];
