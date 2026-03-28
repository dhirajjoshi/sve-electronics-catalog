import { Product, Category } from "../types/catalog";

export const PRODUCT_CATEGORIES: Category[] = [
  {
    id: "tv-audio",
    title: "TV & Entertainment",
    slug: "tvs",
    description: "Experience premium viewing with cutting-edge OLED, QLED, and Mini-LED technology.",
    brands: ["Samsung", "LG", "Haier"],
    filterOptions: [
      { label: "Display Tech", options: ["OLED", "QLED", "4K UHD", "Mini-LED"] },
      { label: "Sizes", options: ["32\"", "43\"", "55\"", "65\"", "75\"", "85\"+"] }
    ]
  },
  {
    id: "washers",
    title: "Washing Machines",
    slug: "washing-machines",
    description: "Fully automatic and durable solutions with AI Direct Drive and EcoBubble tech.",
    brands: ["LG", "Samsung", "IFB"],
    filterOptions: [
      { label: "Type", options: ["Front Load", "Top Load", "Washer Dryer"] },
      { label: "Capacity", options: ["7kg", "8kg", "9kg", "10kg+"] }
    ]
  },
  {
    id: "refrigerators",
    title: "Refrigerators",
    slug: "refrigerators",
    description: "High-capacity storage and energy-efficient cooling for modern homes.",
    brands: ["Whirlpool", "Samsung", "Haier"],
    filterOptions: [
      { label: "Door Style", options: ["Single Door", "Double Door", "Triple Door", "Side-by-Side"] },
      { label: "Cooling Tech", options: ["IntelliSense", "Twin Cooling", "Magic Cooling"] }
    ]
  },
  {
    id: "acs",
    title: "Air Conditioners",
    slug: "air-conditioners",
    description: "Smart cooling optimized for Ahmedabad's summers with Vertis AI and Inverter tech.",
    brands: ["Voltas", "Blue Star", "Daikin", "Panasonic"],
    filterOptions: [
      { label: "Tonnage", options: ["0.75 Ton", "1.0 Ton", "1.5 Ton", "2.0 Ton+"] },
      { label: "Ratings", options: ["3-Star", "5-Star"] }
    ]
  },
  {
    id: "kitchen",
    title: "Kitchen & Utility",
    slug: "kitchen",
    description: "Powerful mixer grinders, ceiling fans, and smart microwave solutions.",
    brands: ["Bajaj", "Crompton", "IFB", "Samsung"],
    filterOptions: [
      { label: "Type", options: ["Mixer Grinder", "Fans", "Microwaves"] }
    ]
  }
];

export const PRODUCTS: Product[] = [
  // --- TVS ---
  {
    id: "samsung-s95h-oled",
    name: "Samsung S95H OLED",
    brand: "Samsung",
    series: "S-Series OLED",
    category: "tvs",
    slug: "samsung-s95h-oled",
    description: "The future of vision. Experience infinite contrast and peerless brilliance in 4K.",
    image: "/assets/products/samsung-tv.png",
    specs: {
      display: ["Pixel-level local dimming", "144Hz Refresh Rate", "100% Color Volume with Quantum Dot"],
      processing: ["Neural Quantum Processor 4K", "AI Upscaling", "Expert Calibration"],
    },
    highlights: ["OLED Technology", "Dolby Atmos", "Infinity One Design"],
    variants: ["55 inch", "65 inch", "77 inch"],
    isBestSeller: true
  },
  {
    id: "haier-m96-mini-led",
    name: "Haier M96 Mini LED",
    brand: "Haier",
    series: "Mini LED Google TV",
    category: "tvs",
    slug: "haier-m96-mini-led",
    description: "M96 QD Mini LED Series featuring Homey AI-powered visual optimization.",
    image: "/assets/products/haier-tv.png",
    specs: {
      tech: ["QD Mini LED Technology", "Google TV OS", "Dolby Vision IQ"],
      audio: ["Harman/Kardon Sound System", "Built-in Subwoofer"],
    },
    highlights: ["Mini LED", "Google TV", "Homey AI"],
    variants: ["55 inch", "65 inch", "75 inch"],
    isBestSeller: true
  },
  {
    id: "lg-oled-evo-g4",
    name: "LG OLED Evo G4",
    brand: "LG",
    series: "Gallery Series",
    category: "tvs",
    slug: "lg-oled-evo-g4",
    description: "LG OLED evo G4 with α11 AI Processor and Brightness Booster Max.",
    image: "/assets/products/lg-tv.png",
    specs: {
      processor: ["α11 AI Processor 4K", "AI Super Upscaling", "Precision Detail"],
      features: ["One Wall Design", "Infinite Contrast", "5 Year Panel Warranty"],
    },
    highlights: ["α11 AI", "Evo Display", "Gallery Design"],
    variants: ["42 inch", "55 inch", "65 inch", "77 inch", "83 inch"]
  },

  // --- WASHERS ---
  {
    id: "lg-9kg-ai-dd",
    name: "LG AI Direct Drive Wash",
    brand: "LG",
    series: "VIVACE Series",
    category: "washing-machines",
    slug: "lg-9kg-ai-dd",
    description: "FHD0905SWM with smart ThinQ and AI-powered fabric care.",
    image: "/assets/products/lg-washer.png",
    specs: {
      performance: ["9Kg Capacity", "AI Direct Drive Motor", "TurboWash 360"],
      health: ["Steam+ Technology", "99.9% Allergy Care"],
    },
    highlights: ["AI DD", "ThinQ WiFi", "TurboWash 360"],
    variants: ["7kg", "8kg", "9kg", "10kg"],
    isBestSeller: true
  },
  {
    id: "samsung-bespoke-ai-laundry",
    name: "Samsung Bespoke AI",
    brand: "Samsung",
    series: "Bespoke Series",
    category: "washing-machines",
    slug: "samsung-bespoke-ai-laundry",
    description: "Bespoke AI Laundry series with energy-saving EcoBubble modes.",
    image: "/assets/products/samsung-washer.png",
    specs: {
      wash: ["AI Ecobubble™", "Super Speed / 39 min", "SpaceMax™ Technology"],
      efficiency: ["SmartThings Energy", "Auto Dispense"],
    },
    highlights: ["EcoBubble", "AI Powered", "Bespoke Design"],
    variants: ["8kg", "10kg", "16kg", "25kg"],
    isBestSeller: true
  },
  {
    id: "ifb-executive-plus",
    name: "IFB Executive Plus",
    brand: "IFB",
    series: "Senator Neo Series",
    category: "washing-machines",
    slug: "ifb-executive-plus",
    description: "ZXB 5.0 Washer Dryer Refresher with Oxyjet Technology.",
    image: "/assets/products/ifb-washer.png",
    specs: {
      tech: ["DeepClean Oxyjet Technology", "9 Swirl Wash", "Steam Wash"],
      protection: ["Shield Warranty", "Voltage Stabilizer Proof"],
    },
    highlights: ["DeepClean", "Oxyjet", "Washer Dryer"],
    variants: ["7kg", "8.5kg", "9kg", "10kg"]
  },

  // --- REFRIGERATORS ---
  {
    id: "whirlpool-570l-sxs",
    name: "Whirlpool IntelliFresh",
    brand: "Whirlpool",
    series: "Protton World Series",
    category: "refrigerators",
    slug: "whirlpool-570l-sxs",
    description: "570L Side-by-Side IntelliSense Inverter cooling performance.",
    image: "/assets/products/whirlpool-fridge.png",
    specs: {
      cooling: ["IntelliSense Inverter Technology", "3D Airflow", "Microblock Technology"],
      storage: ["Deli Bin", "Toughened Glass Shelves"],
    },
    highlights: ["Adaptive Intelligence", "Triple Door", "Inverter Tech"],
    variants: ["184L", "240L", "308L", "467L", "570L", "603L"],
    isBestSeller: true
  },
  {
    id: "samsung-bespoke-family-hub",
    name: "Samsung Bespoke Hub",
    brand: "Samsung",
    series: "Bespoke AI Series",
    category: "refrigerators",
    slug: "samsung-bespoke-family-hub",
    description: "Bespoke AI Refrigerator with SmartThings Family Hub screen.",
    image: "/assets/products/samsung-fridge.png",
    specs: {
      screen: ["21.5\" Family Hub Screen", "AI Vision Inside", "Food Manager"],
      cooling: ["Twin Cooling Plus", "Precise Cooling"],
    },
    highlights: ["AI Family Hub", "Bespoke Design", "Twin Cooling"],
    variants: ["183L", "322L", "465L", "615L", "653L"]
  },
  {
    id: "haier-magic-cooling-sxs",
    name: "Haier Side-By-Side",
    brand: "Haier",
    series: "Vogue Series",
    category: "refrigerators",
    slug: "haier-magic-cooling-sxs",
    description: "French Door Side-By-Side Smart Wifi Series with Magic Cooling.",
    image: "/assets/products/haier-fridge.png",
    specs: {
      cooling: ["Magic Cooling Convertible", "Triple Cooling System"],
      smart: ["Smart Wifi Connectivity", "Inverter Technology"],
    },
    highlights: ["Magic Cooling", "Vogue Design", "Side-By-Side"],
    variants: ["258L", "520L", "630L", "712L"],
    isBestSeller: true
  },

  // --- ACs ---
  {
    id: "daikin-premium-1-5t",
    name: "Daikin Premium AC",
    brand: "Daikin",
    series: "Premium Inverter",
    category: "air-conditioners",
    slug: "daikin-premium-1-5t",
    description: "Daikin's Premium Inverter series with Coanda Airflow technology.",
    image: "/assets/products/daikin-ac.png",
    specs: {
      cooling: ["1.5 Ton Capacity", "Coanda Airflow", "Power Chill Mode"],
      purity: ["PM 2.5 Filter", "Anti-Dust Filter"],
    },
    highlights: ["Coanda Airflow", "PM 2.5 Filter", "Inverter Tech"],
    variants: ["1.0 Ton", "1.5 Ton", "2.0 Ton"],
    isBestSeller: true
  },
  {
    id: "voltas-vertis-ai",
    name: "Voltas Vertis AI",
    brand: "Voltas",
    series: "Vertis AI Zest",
    category: "air-conditioners",
    slug: "voltas-vertis-ai",
    description: "1.5 Ton 3 Star Smart AC with Vertis AI Zest technology.",
    image: "/assets/products/voltas-ac.png",
    specs: {
      system: ["Vertis AI Core", "Adjustable Inverter Tech"],
      rating: ["3 Star Energy Rating", "High Ambient Cooling"],
    },
    highlights: ["Vertis AI", "Adjustable Cooling", "Smart Inverter"],
    variants: ["1 Ton", "1.5 Ton", "2.0 Ton"]
  },

  // --- KITCHEN & UTILITY ---
  {
    id: "bajaj-gx-mixer-grinder",
    name: "Bajaj Military GX Mixer",
    brand: "Bajaj",
    series: "Military Series",
    category: "kitchen",
    slug: "bajaj-gx-mixer-grinder",
    description: "Heavy-duty Military Series Mixer Grinder for tough grinding.",
    image: "/assets/products/bajaj-mixer.png",
    specs: {
      power: ["750W / 1000W Motor", "Copper Motor Wiring"],
      jars: ["Stainless Steel Nutrition Jars", "Easy Lock Lids"],
    },
    highlights: ["Military Series", "High Power", "Durable Build"],
    variants: ["750W", "1000W"],
    isBestSeller: true
  },
  {
    id: "ifb-convection-microwave",
    name: "IFB Convection Oven",
    brand: "IFB",
    series: "Convection Air Fry",
    category: "kitchen",
    slug: "ifb-convection-microwave",
    description: "Convection microwave with Air Fry and Multi-Cook technology.",
    image: "/assets/products/ifb-microwave.png",
    specs: {
      modes: ["Convection", "Grill", "Solo", "Air Fry"],
      capacity: ["20L", "25L", "30L", "34L"],
    },
    highlights: ["Air Fry", "Multi-Cook", "Heater Protection"],
    variants: ["20L Solo", "25L Grill", "34L Convection"]
  }
];

export const getProductsByCategory = (catSlug: string) => PRODUCTS.filter(p => p.category === catSlug);
export const getProductById = (id: string) => PRODUCTS.find(p => p.id === id);
export const getBestSellers = () => PRODUCTS.filter(p => p.isBestSeller);
