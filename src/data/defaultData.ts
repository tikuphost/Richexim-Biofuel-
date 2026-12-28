import {
  CommodityProduct,
  Category,
  RFQQuote,
  Certification,
  Article,
  CareerJob,
  FAQItem,
  ChatSession,
  SocialMediaLink,
  SectionVisibilityConfig,
  TeamMemberItem,
  ProjectShowcaseItem,
  ClientLogoItem,
  ServiceOfferingItem,
  MediaAssetRecord,
  SiteCompanyInfo
} from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'cat-blends',
    name: 'Customized Biomass Blends',
    slug: 'customized-biomass-blends',
    iconName: 'FlaskConical',
    description: 'Engineered tailor-made biomass formulations formulated for specific boiler combustion types (Stoker, FBC, AFBC, CFBC).',
    productCount: 2
  },
  {
    id: 'cat-biofuels',
    name: 'Bio Fuels & Biomass Energy',
    slug: 'bio-fuels-biomass-energy',
    iconName: 'Flame',
    description: 'High-calorific briquettes, pellets, wood chips, and agro-residues designed to substitute industrial coal and furnace oil.',
    productCount: 6
  },
  {
    id: 'cat-charcoal',
    name: 'Coconut Charcoal & Briquettes',
    slug: 'coconut-charcoal-briquettes',
    iconName: 'Sparkles',
    description: 'Premium smokeless coconut shell charcoal with high energy density (7,500-8,000 kcal/kg) and low ash content.',
    productCount: 3
  },
  {
    id: 'cat-carbon',
    name: 'Activated Carbon & Foundry Chips',
    slug: 'activated-carbon-foundry-chips',
    iconName: 'Filter',
    description: 'Industrial filtration, metallurgical foundry casting, and gas absorption grades conforming to ASTM and ISO standards.',
    productCount: 4
  }
];

export const DEFAULT_PRODUCTS: CommodityProduct[] = [
  {
    id: 'prod-custom-blend-1',
    name: 'Customized Biomass Boiler Blend - FBC Grade',
    category: 'Customized Biomass Blends',
    subCategory: 'Boiler Engineering',
    code: 'RME-CBB-FBC',
    hsCode: '4401.39.00',
    calorificValue: '4,200 - 5,200 kcal/kg',
    calorificMin: 4200,
    calorificMax: 5200,
    moisture: '8% - 14%',
    ashContent: '< 3.5%',
    bulkDensity: '380 - 450 kg/m³',
    fixedCarbon: '18% - 22%',
    volatileMatter: '68% - 74%',
    particleSize: '10 - 25 mm',
    minOrderQty: 50,
    basePriceUSD: 115,
    packagingOptions: ['Loose Bulk (Tippers/Dumping)', '1000 kg Jumbo Bags (FIBC)', 'PP Woven Bags 50kg'],
    harvestSeason: 'Year-Round Continuous Supply',
    origin: 'India (Western & Southern Agro-Corridors)',
    applications: ['Fluidized Bed Combustion (FBC)', 'AFBC Steam Boilers', 'Thermic Fluid Heaters', 'Paper Mills & Textile Units'],
    description: 'Engineered tailor-made fuel blend combining pulverized wood chips, agricultural fibers, and coconut shell granules. Delivers stable thermal combustion with low clinkering tendency in FBC boilers.',
    inStock: true,
    featured: true,
    gradeTier: 'Industrial Premium',
    imageUrl: './images/wood-chips-blend.jpg'
  },
  {
    id: 'prod-custom-blend-2',
    name: 'High-Density Briquette Blend - Stoker Grade',
    category: 'Customized Biomass Blends',
    subCategory: 'Boiler Engineering',
    code: 'RME-CBB-STK',
    hsCode: '4401.39.00',
    calorificValue: '4,600 - 5,500 kcal/kg',
    calorificMin: 4600,
    calorificMax: 5500,
    moisture: '< 10%',
    ashContent: '< 2.8%',
    bulkDensity: '620 - 720 kg/m³',
    fixedCarbon: '20% - 25%',
    volatileMatter: '70% - 75%',
    particleSize: '90 mm Cylindrical Briquette',
    minOrderQty: 40,
    basePriceUSD: 128,
    packagingOptions: ['Loose Bulk Containerized', '500 kg Jumbo Bags', 'Palletized Shrink Wrap'],
    harvestSeason: 'Year-Round Continuous Supply',
    origin: 'India',
    applications: ['Traveling Grate Boilers', 'Industrial Stoker Boilers', 'Rotary Kilns', 'Ceramic Tile Firing'],
    description: 'Specially compacted cylindrical formulation designed for traveling grate stoker boilers requiring sustained flame length and high radiant heat release without premature disintegrations.',
    inStock: true,
    featured: false,
    gradeTier: 'Export Grade A+',
    imageUrl: './images/wood-pellets-briquettes.jpg'
  },
  {
    id: 'prod-briquettes-pellets',
    name: 'High-Calorific Biomass Briquettes (90mm)',
    category: 'Bio Fuels & Biomass Energy',
    subCategory: 'Solid Biofuel',
    code: 'RME-BIO-BRQ90',
    hsCode: '4401.32.00',
    calorificValue: '4,400 - 4,800 kcal/kg',
    calorificMin: 4400,
    calorificMax: 4800,
    moisture: '< 8%',
    ashContent: '1.8% - 3.2%',
    bulkDensity: '650 - 750 kg/m³',
    fixedCarbon: '19% - 23%',
    volatileMatter: '72% - 78%',
    particleSize: 'Diameter 90mm x Length 150-300mm',
    minOrderQty: 25,
    basePriceUSD: 120,
    packagingOptions: ['25kg PP Bags', '1000kg FIBC Jumbo Bags', 'Breakbulk / FCL'],
    harvestSeason: 'Continuous Manufacturing',
    origin: 'India / Export Hubs',
    applications: ['Heavy Steam Generation', 'Cement Kiln Pre-heaters', 'Distilleries', 'Rubber Plants'],
    description: 'Manufactured with high-pressure piston extrusion technology without chemical binders. Replaces Indonesian thermal coal cleanly with zero sulfur dioxide emissions.',
    inStock: true,
    featured: true,
    gradeTier: 'Export Grade A+',
    imageUrl: './images/wood-pellets-briquettes.jpg'
  },
  {
    id: 'prod-wood-pellets',
    name: 'Certified Industrial Wood Pellets (6mm / 8mm)',
    category: 'Bio Fuels & Biomass Energy',
    subCategory: 'Wood Fuels',
    code: 'RME-WOD-PEL6',
    hsCode: '4401.31.00',
    calorificValue: '4,500 - 4,900 kcal/kg',
    calorificMin: 4500,
    calorificMax: 4900,
    moisture: '< 8.5%',
    ashContent: '< 1.5%',
    bulkDensity: '680 - 740 kg/m³',
    fixedCarbon: '21%',
    volatileMatter: '76%',
    particleSize: '6 mm & 8 mm ENplus-A1 Aligned',
    minOrderQty: 50,
    basePriceUSD: 145,
    packagingOptions: ['15kg Retail Polybags', '1000kg Heavy Jumbo Bags', 'Container Bulk Liners'],
    harvestSeason: 'Continuous',
    origin: 'India / Southeast Asia',
    applications: ['Automated Hopper Feeder Boilers', 'Food & Dairy Processing', 'District Heating', 'Co-Firing Thermal Power'],
    description: 'Manufactured from 100% debarked hardwood sawdust. High mechanical durability (>97.5%) ensuring minimal fine dust formation during ocean container transit.',
    inStock: true,
    featured: true,
    gradeTier: 'Export Grade A+',
    imageUrl: './images/wood-pellets-briquettes.jpg'
  },
  {
    id: 'prod-industrial-wood-chips',
    name: 'Industrial Wood Chips & Sifted Powder',
    category: 'Bio Fuels & Biomass Energy',
    subCategory: 'Wood Fuels',
    code: 'RME-WOD-CHP',
    hsCode: '4401.22.00',
    calorificValue: '3,800 - 4,500 kcal/kg',
    calorificMin: 3800,
    calorificMax: 4500,
    moisture: '15% - 25% (Air Dried)',
    ashContent: '1% - 3%',
    bulkDensity: '280 - 350 kg/m³',
    fixedCarbon: '17%',
    volatileMatter: '78%',
    particleSize: 'G30 / G50 Screened',
    minOrderQty: 100,
    basePriceUSD: 85,
    packagingOptions: ['Loose Bulk FCL Container', 'Heavy Woven FIBC Bags'],
    harvestSeason: 'All Seasons',
    origin: 'India',
    applications: ['Biomass Cogeneration', 'Pulp & Paper Mill Furnaces', 'Gasification Plants'],
    description: 'Homogenously chipped hard-timber biomass with low bark content. Screened to remove oversize chips and fine dust for consistent pneumatic conveying.',
    inStock: true,
    featured: false,
    gradeTier: 'Industrial Premium',
    imageUrl: './images/wood-chips-blend.jpg'
  },
  {
    id: 'prod-groundnut-shell',
    name: 'Processed Groundnut Shell Biomass Fuel',
    category: 'Bio Fuels & Biomass Energy',
    subCategory: 'Agro Biomass',
    code: 'RME-AGR-GNS',
    hsCode: '1202.42.00',
    calorificValue: '4,000 - 4,500 kcal/kg',
    calorificMin: 4000,
    calorificMax: 4500,
    moisture: '8% - 12%',
    ashContent: '3% - 5%',
    bulkDensity: '300 - 400 kg/m³',
    fixedCarbon: '18%',
    volatileMatter: '73%',
    particleSize: 'Natural Shell & Crushed',
    minOrderQty: 30,
    basePriceUSD: 98,
    packagingOptions: ['30kg Gunny Bags', 'Loose Bulk Container Dump'],
    harvestSeason: 'October - April Peak Season',
    origin: 'Gujarat & Karnataka Agro Corridors',
    applications: ['Brick Kilns', 'Oil Extraction Boilers', 'Solvent Plants'],
    description: 'Abundant agricultural residue with swift ignition characteristics and steady thermal yield. An economical primary fuel for seasonal heating requirements.',
    inStock: true,
    featured: false,
    gradeTier: 'Standard Processed',
    imageUrl: './images/agro-biomass-husks.jpg'
  },
  {
    id: 'prod-coffee-shell',
    name: 'High-Thermal Coffee Husk & Shell',
    category: 'Bio Fuels & Biomass Energy',
    subCategory: 'Agro Biomass',
    code: 'RME-AGR-CFS',
    hsCode: '0901.90.10',
    calorificValue: '4,200 - 4,800 kcal/kg',
    calorificMin: 4200,
    calorificMax: 4800,
    moisture: '8% - 12%',
    ashContent: '2% - 4%',
    bulkDensity: '320 - 420 kg/m³',
    fixedCarbon: '19%',
    volatileMatter: '74%',
    particleSize: 'Pelletized or Raw Flakes',
    minOrderQty: 25,
    basePriceUSD: 110,
    packagingOptions: ['40kg Woven Bags', '750kg Jumbo Bags'],
    harvestSeason: 'November - March',
    origin: 'Western Ghats, India',
    applications: ['Coffee Processing Mills', 'Textile Dyeing Furnaces', 'Tea Drying Estates'],
    description: 'Premium agro-residue derived from coffee curing processing. Exceptional clean-burning attributes with pleasant aroma and low corrosive slagging.',
    inStock: true,
    featured: false,
    gradeTier: 'Industrial Premium',
    imageUrl: './images/agro-biomass-husks.jpg'
  },
  {
    id: 'prod-coconut-charcoal-briquettes',
    name: 'Smokeless Coconut Charcoal Briquettes (Hexagonal / Cube)',
    category: 'Coconut Charcoal & Briquettes',
    subCategory: 'Charcoal Products',
    code: 'RME-CHR-CCB',
    hsCode: '4402.90.10',
    calorificValue: '7,500 - 8,000 kcal/kg',
    calorificMin: 7500,
    calorificMax: 8000,
    moisture: '< 6%',
    ashContent: '< 2.5% (White Ash)',
    bulkDensity: '620 - 700 kg/m³',
    fixedCarbon: '78% - 84%',
    volatileMatter: '< 13%',
    particleSize: '50x50x25mm Cube / 40x100mm Hexagon',
    minOrderQty: 18,
    basePriceUSD: 520,
    packagingOptions: ['1kg / 10kg Full Color Inner Box with Master Carton', '10kg Kraft Paper Bag', '20ft FCL Container'],
    harvestSeason: 'Continuous All Year',
    origin: 'Kerala & Tamil Nadu Coastal Belt',
    applications: ['Commercial Shisha & Hookah Cafes', 'Premium BBQ & Grills', 'High-Temperature Metallurgy', 'Air Filtration Blocks'],
    description: 'Manufactured with 100% genuine aged coconut shell charcoal and food-grade tapioca starch binder. Delivers 2.5+ hours burning duration with zero sparks, no smoke, and pure white ash.',
    inStock: true,
    featured: true,
    gradeTier: 'Export Grade A+',
    imageUrl: './images/coconut-charcoal.jpg'
  },
  {
    id: 'prod-coconut-charcoal-raw',
    name: 'Natural Coconut Shell Charcoal Chips (Crushed & Sized)',
    category: 'Coconut Charcoal & Briquettes',
    subCategory: 'Raw Carbon Minerals',
    code: 'RME-CHR-CSC',
    hsCode: '4402.90.10',
    calorificValue: '7,000 - 7,500 kcal/kg',
    calorificMin: 7000,
    calorificMax: 7500,
    moisture: '< 8%',
    ashContent: '< 3.0%',
    bulkDensity: '550 - 650 kg/m³',
    fixedCarbon: '74% - 80%',
    volatileMatter: '14% - 17%',
    particleSize: '3x6 mesh, 4x8 mesh, 8x20 mesh',
    minOrderQty: 20,
    basePriceUSD: 440,
    packagingOptions: ['25kg PP Woven Bags', '500kg FIBC Jumbo Bags'],
    harvestSeason: 'Continuous',
    origin: 'Southern India',
    applications: ['Activated Carbon Manufacturing Feedstock', 'Foundry Carbon Additive', 'Soil Remediation Biochar'],
    description: 'High-purity carbonized coconut shell chips crafted through traditional controlled pyrolisis pits. Free of soil and sand contaminants.',
    inStock: true,
    featured: false,
    gradeTier: 'Export Grade A+',
    imageUrl: './images/coconut-charcoal.jpg'
  },
  {
    id: 'prod-act-carbon-foundry',
    name: 'Coconut Charcoal Chips for Iron & Auto Castings',
    category: 'Activated Carbon & Foundry Chips',
    subCategory: 'Metallurgical Minerals',
    code: 'RME-CAR-FND',
    hsCode: '3802.10.00',
    calorificValue: '7,200 - 7,600 kcal/kg',
    calorificMin: 7200,
    calorificMax: 7600,
    moisture: '< 5%',
    ashContent: '< 3.0%',
    bulkDensity: '520 - 600 kg/m³',
    fixedCarbon: '82% - 86%',
    volatileMatter: '< 11%',
    particleSize: '10 - 25 mm Uniform Foundry Fraction',
    minOrderQty: 25,
    basePriceUSD: 480,
    packagingOptions: ['500kg Jumbo Bags on Heat-Treated ISPM-15 Wooden Pallets', '25kg Bags'],
    harvestSeason: 'Continuous Manufacturing (25,000 MT Annual Capacity)',
    origin: 'India',
    applications: ['Cast Iron (C.I.) Automotive Parts', 'Engine Block Casting', 'Foundry Ladle Recarburization', 'Steel Making Inoculant'],
    description: 'Engineered specifically for heavy foundry applications and automotive castings. Ensures superior carbon dissolution rate and clean metal melt chemistry.',
    inStock: true,
    featured: true,
    gradeTier: 'Export Grade A+',
    imageUrl: './images/coconut-charcoal.jpg'
  },
  {
    id: 'prod-act-carbon-powder',
    name: 'Powdered Activated Carbon (PAC) - Water & Sugar Refining',
    category: 'Activated Carbon & Foundry Chips',
    subCategory: 'Filtration Media',
    code: 'RME-CAR-PAC',
    hsCode: '3802.10.00',
    calorificValue: 'N/A (Adsorption Chemical)',
    calorificMin: 0,
    calorificMax: 0,
    moisture: '< 5%',
    ashContent: '< 4%',
    bulkDensity: '420 - 500 kg/m³',
    fixedCarbon: '88% - 92%',
    volatileMatter: '< 8%',
    particleSize: '200 - 325 mesh (90% passing)',
    minOrderQty: 10,
    basePriceUSD: 890,
    packagingOptions: ['25kg Multiwall Kraft Bags with PE Liner', '500kg Jumbo Bags'],
    harvestSeason: 'Continuous (32,500 MT Annual Facility)',
    origin: 'India',
    applications: ['Municipal Water Potabilization', 'Edible Vegetable Oil Bleaching', 'Sugar Decolorization', 'Fine Pharmaceutical Intermediates'],
    description: 'Steam-activated high-adsorption micro-porous carbon powder. Iodine number 900 - 1150 mg/g; Methylene blue value 180 - 240 mg/g.',
    inStock: true,
    featured: false,
    gradeTier: 'Export Grade A+',
    imageUrl: './images/activated-carbon-lab.jpg'
  },
  {
    id: 'prod-act-carbon-granular',
    name: 'Granular Activated Carbon (GAC) - Gas Phase & Air Purification',
    category: 'Activated Carbon & Foundry Chips',
    subCategory: 'Filtration Media',
    code: 'RME-CAR-GAC',
    hsCode: '3802.10.00',
    calorificValue: 'N/A (Adsorption Media)',
    calorificMin: 0,
    calorificMax: 0,
    moisture: '< 4%',
    ashContent: '< 3.5%',
    bulkDensity: '480 - 540 kg/m³',
    fixedCarbon: '90%',
    volatileMatter: '< 6%',
    particleSize: '4x8 mesh, 8x16 mesh, 8x30 mesh, 12x40 mesh',
    minOrderQty: 5,
    basePriceUSD: 1150,
    packagingOptions: ['25kg Heavy Duty PP Polybags', 'Palletized 550kg Big Bags'],
    harvestSeason: 'Continuous',
    origin: 'India',
    applications: ['Automotive Canister Adsorption', 'Chemical Vapor Recovery', 'Gold Cyanidation CIP/CIL Recovery', 'Industrial Exhaust Scrubbers'],
    description: 'High hardness (>98.5%) granular coconut shell activated carbon. Outstanding resistance to attrition during rapid fluidized gas stripping and solvent recovery cycles.',
    inStock: true,
    featured: true,
    gradeTier: 'Export Grade A+',
    imageUrl: './images/activated-carbon-lab.jpg'
  }
];

export const DEFAULT_CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-iso-9001',
    name: 'ISO 9001:2015 Quality Management System',
    issuer: 'TUV SUD International Certification Body',
    code: 'ISO-9001-QMS-2024',
    issueDate: '2023-04-12',
    validUntil: '2026-04-11',
    accreditedBody: 'IAF / UKAS Management Systems',
    category: 'Quality',
    description: 'Certified for international manufacturing, processing, sampling, and export of processed biomass solid fuels, charcoal, and activated carbon.',
    badgeCode: 'ISO 9001:2015',
    documentNumber: 'TUV-IN-88942-01'
  },
  {
    id: 'cert-apeda',
    name: 'APEDA Registration-cum-Membership Certificate (RCMC)',
    issuer: 'Ministry of Commerce and Industry, Government of India',
    code: 'APEDA-EXP-2022-771',
    issueDate: '2022-08-01',
    validUntil: '2027-07-31',
    accreditedBody: 'Agricultural & Processed Food Products Export Development Authority',
    category: 'Export Trade',
    description: 'Official export license covering agro-residue biomass, agricultural shells, husk fuels, and sustainable organic derivatives.',
    badgeCode: 'APEDA VERIFIED',
    documentNumber: 'APEDA/REG/DEL/2022/9902'
  },
  {
    id: 'cert-iso-14001',
    name: 'ISO 14001:2015 Environmental Management Standard',
    issuer: 'Bureau Veritas Certification',
    code: 'ISO-14001-EMS-554',
    issueDate: '2023-11-15',
    validUntil: '2026-11-14',
    accreditedBody: 'ANAB Accreditation Board',
    category: 'Sustainability',
    description: 'Verifies zero-waste processing facilities, closed-loop thermal dust recycling, and audited life-cycle carbon neutrality.',
    badgeCode: 'ISO 14001:2015',
    documentNumber: 'BV-EMS-2023-1049'
  },
  {
    id: 'cert-halal-kosher',
    name: 'Halal & Kosher Food-Grade Processing Certification',
    issuer: 'Halal India & Kosher European Inspection Council',
    code: 'HK-FGC-2024',
    issueDate: '2024-01-10',
    validUntil: '2027-01-09',
    accreditedBody: 'World Halal Council (WHC) & Orthodox Rabbinical Authority',
    category: 'Religious',
    description: 'Authorizes activated carbon and coconut charcoal usage in edible sugar de-colorization, fruit juice clarification, and pharmaceutical grade purification.',
    badgeCode: 'HALAL & KOSHER',
    documentNumber: 'HIC-IND-2024-910'
  },
  {
    id: 'cert-fssai',
    name: 'FSSAI Central Food Safety License',
    issuer: 'Food Safety and Standards Authority of India',
    code: 'FSSAI-LIC-100220',
    issueDate: '2023-02-18',
    validUntil: '2028-02-17',
    accreditedBody: 'Government of India Health Directorate',
    category: 'Safety',
    description: 'Certified for compliant handling and export of high-purity biomass clarifying carbons intended for food, brewery, and distillery refining.',
    badgeCode: 'FSSAI CERTIFIED',
    documentNumber: '10022041000845'
  },
  {
    id: 'cert-enplus',
    name: 'Biomass Calorific & Heavy Metals Safety Compliance (ASTM D5865)',
    issuer: 'SGS India Testing Laboratory',
    code: 'SGS-EXP-CAL-2024',
    issueDate: '2024-03-01',
    validUntil: '2027-03-01',
    accreditedBody: 'NABL ISO/IEC 17025 Certified Laboratories',
    category: 'Quality',
    description: 'Laboratory tested batch certifications confirming sulfur content < 0.05%, chlorine < 0.03%, and zero synthetic binders or toxic heavy metal trace elements.',
    badgeCode: 'SGS LAB AUDITED',
    documentNumber: 'SGS-MNL-2024-8832'
  }
];

export const DEFAULT_QUOTES: RFQQuote[] = [
  {
    id: 'rfq-2026-081',
    quoteNumber: 'RME-RFQ-2026-081',
    createdAt: '2026-09-02T14:20:00.000Z',
    buyerName: 'Marcus Lindholm',
    buyerCompany: 'Nordic Clean Energy Kraft AB',
    buyerEmail: 'm.lindholm@nordickraft.se',
    buyerPhone: '+46 8 555 1290',
    buyerCountry: 'Sweden',
    destinationPort: 'Port of Gothenburg, Sweden',
    incoterm: 'CIF',
    items: [
      {
        productId: 'prod-wood-pellets',
        productName: 'Certified Industrial Wood Pellets (6mm / 8mm)',
        hsCode: '4401.31.00',
        volume: 250,
        unit: 'MT',
        unitPriceUSD: 145,
        selectedPackaging: '1000kg Heavy Jumbo Bags',
        lineTotalUSD: 36250
      }
    ],
    subtotalUSD: 36250,
    freightCostUSD: 4850,
    insuranceCostUSD: 320,
    inspectionFeeUSD: 450,
    discountUSD: 870,
    totalUSD: 41000,
    status: 'Confirmed',
    notes: 'Scheduled for October maritime shipment from Nhava Sheva Port (JNPT). Inspection certificate required by SGS.',
    paymentTerms: '30% Advance T/T, 70% against Bill of Lading (B/L) scan copy',
    estimatedDeliveryWeeks: 4,
    validUntil: '2026-10-15',
    assignedManager: 'Vikramaditya Rao (VP Global Sales)'
  },
  {
    id: 'rfq-2026-094',
    quoteNumber: 'RME-RFQ-2026-094',
    createdAt: '2026-09-06T09:15:00.000Z',
    buyerName: 'Ahmed Al-Mansoor',
    buyerCompany: 'Gulf Foundry & Metal Works LLC',
    buyerEmail: 'purchasing@gulffoundry.ae',
    buyerPhone: '+971 4 332 9081',
    buyerCountry: 'United Arab Emirates',
    destinationPort: 'Jebel Ali Port (Dubai), UAE',
    incoterm: 'CIF',
    items: [
      {
        productId: 'prod-act-carbon-foundry',
        productName: 'Coconut Charcoal Chips for Iron & Auto Castings',
        hsCode: '3802.10.00',
        volume: 100,
        unit: 'MT',
        unitPriceUSD: 480,
        selectedPackaging: '500kg Jumbo Bags on Heat-Treated ISPM-15 Wooden Pallets',
        lineTotalUSD: 48000
      },
      {
        productId: 'prod-coconut-charcoal-briquettes',
        productName: 'Smokeless Coconut Charcoal Briquettes (Hexagonal / Cube)',
        hsCode: '4402.90.10',
        volume: 25,
        unit: 'MT',
        unitPriceUSD: 520,
        selectedPackaging: '10kg Kraft Paper Bag',
        lineTotalUSD: 13000
      }
    ],
    subtotalUSD: 61000,
    freightCostUSD: 3100,
    insuranceCostUSD: 420,
    inspectionFeeUSD: 350,
    discountUSD: 1500,
    totalUSD: 63370,
    status: 'Quoted',
    notes: 'Special pallet fumigation stamp required for UAE customs clearance.',
    paymentTerms: '100% Irrevocable Confirmed Letter of Credit (L/C) at Sight',
    estimatedDeliveryWeeks: 2,
    validUntil: '2026-09-30',
    assignedManager: 'Priya Nambiar (Middle East Regional Desk)'
  },
  {
    id: 'rfq-2026-102',
    quoteNumber: 'RME-RFQ-2026-102',
    createdAt: '2026-09-08T11:45:00.000Z',
    buyerName: 'Jean-Luc Moreau',
    buyerCompany: 'Compagnie Sucrière de l’Ouest',
    buyerEmail: 'jl.moreau@sucre-ouest.fr',
    buyerPhone: '+33 2 40 88 12 34',
    buyerCountry: 'France',
    destinationPort: 'Port of Le Havre, France',
    incoterm: 'FOB',
    items: [
      {
        productId: 'prod-act-carbon-powder',
        productName: 'Powdered Activated Carbon (PAC) - Water & Sugar Refining',
        hsCode: '3802.10.00',
        volume: 40,
        unit: 'MT',
        unitPriceUSD: 890,
        selectedPackaging: '25kg Multiwall Kraft Bags with PE Liner',
        lineTotalUSD: 35600
      }
    ],
    subtotalUSD: 35600,
    freightCostUSD: 0,
    insuranceCostUSD: 0,
    inspectionFeeUSD: 300,
    discountUSD: 500,
    totalUSD: 35400,
    status: 'Pending',
    notes: 'Buyer arranging own ocean charter from Cochin Port. Requested certificate of kosher compliance and food grade safety.',
    paymentTerms: 'T/T 20% Deposit, 80% against Mate’s Receipt',
    estimatedDeliveryWeeks: 3,
    validUntil: '2026-10-08',
    assignedManager: 'Ananya Sharma (Logistics Coordinator)'
  }
];

export const DEFAULT_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Decarbonizing Industrial Boilers: The Economic Math of Switching from Coal to Biomass Briquettes',
    slug: 'decarbonizing-boilers-coal-to-biomass-math',
    excerpt: 'How thermal power and textile mills are reducing operating cost by 18-24% while eliminating carbon penalties through custom high-calorific briquettes.',
    content: 'Transitioning from Indonesian imported thermal coal (calorific 4,800-5,400 kcal/kg with 1.2% sulfur) to engineered biomass briquettes (calorific 4,500-5,000 kcal/kg with zero sulfur) is no longer solely an ESG mandate—it is now a direct bottom-line optimization. In 2026, carbon credit arbitrage combined with favorable import tariffs for renewable biomass creates net savings of $14 to $22 per metric ton of steam generated. Furthermore, the ash generated from biomass combustion contains high potassium and phosphorus values, turning boiler waste into marketable agricultural soil conditioners instead of toxic fly ash landfill liabilities.',
    category: 'Biomass Decarbonization',
    author: 'Dr. K. S. Rajasekharan',
    authorRole: 'Chief Combustion Engineer, Richmount Biofuels',
    date: '2026-08-28',
    readTime: '6 min read',
    status: 'Approved',
    tags: ['Decarbonization', 'Boiler Engineering', 'Cost Optimization', 'Clean Energy'],
    views: 1420
  },
  {
    id: 'art-2',
    title: 'Global Coconut Shell Supply Outlook 2026: Monsoon Impact & Activated Carbon Yields',
    slug: 'global-coconut-shell-supply-outlook-2026',
    excerpt: 'Comprehensive harvest assessment from South Indian coastal belts and Southeast Asian exporters detailing shell density and micro-pore structural integrity.',
    content: 'The 2026 southwest monsoon yielded robust coconut productivity across the Kerala, Tamil Nadu, and Karnataka agricultural corridors, stabilizing raw coconut shell feedstock prices. For activated carbon manufacturers, mature coconut shells with high lignocellulose content (over 34% lignin) are crucial for synthesizing high-surface-area micro-porous matrices (BET surface area exceeding 1,150 m²/g). Our processing facilities have locked forward contracts for 45,000 MT of raw aged shell to insulate international buyers against seasonal price fluctuations.',
    category: 'Crop & Harvest Report',
    author: 'Meera Pillai',
    authorRole: 'Head of Agro-Supply Chain, Richmount Biofuels',
    date: '2026-08-14',
    readTime: '5 min read',
    status: 'Approved',
    tags: ['Coconut Shell', 'Market Intelligence', 'Activated Carbon', 'Export Price Trends'],
    views: 980
  },
  {
    id: 'art-3',
    title: 'Optimizing Fluidized Bed Combustion (FBC) with Custom Multi-Source Agro Blends',
    slug: 'optimizing-fbc-boilers-multi-source-agro-blends',
    excerpt: 'Preventing bed agglomeration and alkali slagging by adjusting silica-to-potassium ratios in composite biomass formulations.',
    content: 'Single-source agricultural biomass fuels like 100% rice husk or 100% bagasse often lead to severe bed sintering and refractory erosion due to low ash fusion temperatures (<1,050°C). By formulating a calibrated blend of wood chips, groundnut shells, and coconut charcoal fines, Richmount Biofuels creates composite fuels with elevated ash softening temperatures (>1,280°C). This study outlines the precise mass-balance formulations that allow multi-megawatt industrial boilers to operate continuously without unplanned deslagging shutdowns.',
    category: 'Boiler Efficiency',
    author: 'R. Balakrishnan',
    authorRole: 'Technical Services Director',
    date: '2026-07-30',
    readTime: '8 min read',
    status: 'Approved',
    tags: ['FBC Boilers', 'Slagging Prevention', 'Thermal Efficiency', 'Custom Blends'],
    views: 1250
  },
  {
    id: 'art-4',
    title: 'Navigating New European Union CBAM (Carbon Border Adjustment Mechanism) Regulations for Importers',
    slug: 'eu-cbam-biomass-export-compliance-2026',
    excerpt: 'Detailed compliance checklist for European industrial procurement managers importing certified carbon-neutral bio-commodities.',
    content: 'With the full enforcement phase of the EU Carbon Border Adjustment Mechanism (CBAM), European importers must report verified embedded emissions for energy-intensive sectors like steel, fertilizers, and foundries. Utilizing Richmount Biofuels’ ISO 14001 and SGS-audited carbon-neutral biofuels enables EU enterprises to submit certified zero-emission fuel documentation, eliminating punitive border equalization levies.',
    category: 'Global Supply Chain',
    author: 'Alexander Sterling',
    authorRole: 'International Trade Counsel, Richmount Biofuels',
    date: '2026-07-15',
    readTime: '7 min read',
    status: 'Approved',
    tags: ['EU CBAM', 'Trade Regulations', 'Compliance', 'Export Logistics'],
    views: 2100
  }
];

export const DEFAULT_CAREERS: CareerJob[] = [
  {
    id: 'job-1',
    title: 'Senior International Export Logistics Manager',
    department: 'Export Logistics',
    location: 'Kochi / Mumbai (Hybrid)',
    type: 'Full-time',
    experience: '5 - 8 Years',
    description: 'Lead ocean freight negotiations, breakbulk charters, customs clearance, and container shipping lines across European and Middle East export trade lanes.',
    requirements: [
      'Deep proficiency in ocean freight contracts, Incoterms 2020, and bill of lading documentation',
      'Experience coordinating FCL/LCL and breakbulk charters from Nhava Sheva, Cochin, and Chennai ports',
      'Knowledge of phytosanitary certifications and fumigation protocols'
    ],
    responsibilities: [
      'Negotiate competitive freight spot and contract rates with Maersk, MSC, and CMA CGM',
      'Oversee end-to-end documentation from proforma invoice to customs e-BRC filing',
      'Coordinate warehouse stuffing and pre-shipment surveyor inspections'
    ],
    active: true
  },
  {
    id: 'job-2',
    title: 'Biomass Quality Control Chemist & Lab Head',
    department: 'Quality & Lab',
    location: 'Coimbatore Plant / Lab',
    type: 'Full-time',
    experience: '3 - 6 Years',
    description: 'Manage our analytical testing laboratory for bomb calorimetry, proximate analysis, ash fusion temperature testing, and moisture meters.',
    requirements: [
      'M.Sc. in Chemistry or Chemical Engineering',
      'Hands-on experience with Parr Bomb Calorimeters, muffle furnaces, and titration equipment',
      'Familiarity with ASTM D5865 and ISO 17225 solid biofuel standards'
    ],
    responsibilities: [
      'Issue Certificate of Analysis (COA) for every export container lot',
      'Formulate customer-specific fuel blends according to client boiler specifications',
      'Conduct routine audits on raw material sourcing and crushing quality'
    ],
    active: true
  },
  {
    id: 'job-3',
    title: 'International Business Development Executive (Europe & MENA)',
    department: 'International Trade',
    location: 'Bangalore / Remote',
    type: 'Full-time',
    experience: '2 - 5 Years',
    description: 'Drive strategic enterprise sales of industrial biomass pellets, coconut charcoal, and foundry grade carbon to multinational corporations.',
    requirements: [
      'Demonstrated B2B track record in commodity trading, renewable energy, or metallurgical raw materials',
      'Fluent English with European or Arabic language skills as an advantage',
      'Exceptional contract negotiation and client relationship management'
    ],
    responsibilities: [
      'Identify and onboard thermal power plants, cement kilns, and foundries transitioning to green fuel',
      'Present technical feasibility and cost-benefit analysis of custom biomass blends',
      'Manage pipeline from RFQ generation to long-term annual supply contracts'
    ],
    active: true
  }
];

export const DEFAULT_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Incoterms & Shipping',
    question: 'Which international trade Incoterms do you support for export contracts?',
    answer: 'We routinely issue commercial contracts under Incoterms 2020 including CIF (Cost, Insurance & Freight), CFR (Cost & Freight), FOB (Free On Board Nhava Sheva / Cochin / Mundra ports), EXW (Ex-Works factory gate), and DAP (Delivered at Place) for select European and GCC industrial terminals. Our maritime chartering desk manages containerized FCL and breakbulk vessel fixtures.',
    tags: ['Incoterms', 'CIF', 'FOB', 'Maritime', 'JNPT']
  },
  {
    id: 'faq-2',
    category: 'Packaging & MOQ',
    question: 'What is the Minimum Order Quantity (MOQ) for international container shipments?',
    answer: 'Our standard export MOQ is 1 x 20ft FCL (approximately 18 to 22 Metric Tons depending on commodity density and bag specification) or 1 x 40ft HC FCL (approx. 25 to 28 MT). For trial industrial boiler testing and laboratory evaluations, palletized LCL air/sea sample consignments can be arranged upon commercial request.',
    tags: ['MOQ', 'FCL', 'Container', 'Tonnage', 'Samples']
  },
  {
    id: 'faq-3',
    category: 'Quality & Lab COA',
    question: 'What laboratory testing and inspection certificates accompany every export shipment?',
    answer: 'Every export container lot is provided with an official Certificate of Analysis (COA) containing bomb calorimetry (ASTM D5865), proximate analysis (moisture, ash content, volatile matter, fixed carbon), and ultimate elemental analysis (C, H, N, S, O). We offer independent pre-shipment sampling and testing by globally recognized surveyors (SGS, Bureau Veritas, or Intertek), accompanied by Phytosanitary Fumigation certificates and Chamber of Commerce Legalized Certificates of Origin.',
    tags: ['COA', 'ASTM', 'SGS', 'Calorific', 'Fumigation']
  },
  {
    id: 'faq-4',
    category: 'Custom Formulations',
    question: 'Can you formulate custom biomass fuel blends for specific industrial boiler designs?',
    answer: 'Yes. Our specialized blending facility calibrates particle sizes (5mm to 90mm), gross calorific value (3,800 to 7,500 kcal/kg), and high ash fusion temperatures (>1280°C) tailored specifically for FBC (Fluidized Bed Combustion), AFBC, CFBC, and Stoker industrial boilers. Blending saw-dust, groundnut husk, and torrefied bio-coal prevents clinkering and boiler tube slagging.',
    tags: ['Boilers', 'AFBC', 'CFBC', 'Slagging', 'Calorific']
  },
  {
    id: 'faq-5',
    category: 'Payment & L/C',
    question: 'What are standard international commercial payment terms for export orders?',
    answer: 'Our primary export payment structures are: 1) 30% Advance T/T upon contract signing with 70% against emailed non-negotiable Bill of Lading (B/L) and SGS inspection certificate, or 2) 100% Irrevocable Confirmed Letter of Credit (L/C) at Sight from prime international tier-1 banks conforming to ICC UCP 600 regulations.',
    tags: ['Payment', 'Letter of Credit', 'T/T', 'Trade Finance', 'UCP 600']
  },
  {
    id: 'faq-6',
    category: 'Packaging & MOQ',
    question: 'What export packaging configurations are available for pellets and briquettes?',
    answer: 'We provide heavy-duty export packaging designed to withstand oceanic humidity: 1) 1,000 kg UV-stabilized PP Jumbo Bags with bottom discharge spouts and moisture barrier liners, 2) 25 kg / 50 kg multi-wall PP woven bags on heat-treated ISPM-15 wooden pallets, 3) 15 kg PE retail-ready transparent bags with barcode labelling, and 4) Full container bulk liner bags for mechanized pneumatic discharge.',
    tags: ['Packaging', 'Jumbo Bags', 'ISPM-15', 'Pallets', 'Bulk']
  },
  {
    id: 'faq-7',
    category: 'EU Regulations',
    question: 'Are your biomass fuels compliant with EU CBAM (Carbon Border Adjustment Mechanism) & EUDR?',
      answer: 'Yes. All Richmount Biofuels solid biofuels are sourced from certified agricultural residuals and sawmill co-products without deforestation risk. We provide comprehensive carbon accounting dossiers specifying embedded emissions data per Metric Ton, ensuring seamless compliance with European Union CBAM transitional registries and EUDR timber traceability standards.',
    tags: ['CBAM', 'EUDR', 'Carbon Footprint', 'Decarbonization', 'Europe']
  },
  {
    id: 'faq-8',
    category: 'Incoterms & Shipping',
    question: 'What is the standard production lead time and maritime transit duration?',
    answer: 'Standard manufacturing and port staging lead time is 7 to 12 business days from confirmed order / operative L/C. Ocean transit from Nhava Sheva (JNPT Mumbai) is approximately 18–24 days to Western European ports (Rotterdam, Antwerp, Hamburg), 4–6 days to GCC ports (Jebel Ali, Dammam), and 10–14 days to Southeast Asian terminals (Singapore, Port Klang).',
    tags: ['Lead Time', 'Transit', 'Shipping', 'Rotterdam', 'Jebel Ali']
  }
];

export const DEFAULT_METRICS = {
  annualTonnage: '65,500+ MT',
  countriesExported: '30+',
  clientsServed: '300+',
  yearsExperience: '30+ Yrs',
  annualTonnageMT: 65500,
  qualityAccreditations: 6,
  co2OffsetMT: 420000,
  totalOrdersCompleted: 1450
};

export const DEFAULT_COMPANY_INFO: SiteCompanyInfo = {
  companyName: 'Richmount Biofuels',
  groupName: 'Richmount Biofuels',
  foundingYear: '1994',
  hqAddress: 'Richmount Tower, Export Promotion Industrial Park, Kochi / Mumbai Port Hub, India',
  phone: '+91 8921517645',
  email: 'exports@richmountbiofuels.com',
  whatsapp: '+91 8921517645',
  tagline: 'Industrial Biomass & Green Energy Solutions',
  mission: 'Empowering global heavy industries to decarbonize steam and metallurgical processes with audited, zero-deforestation solid bio-commodities.'
};

export const DEFAULT_SECTION_VISIBILITY: SectionVisibilityConfig = {
  sections: {
    heroBanner: true,
    heroMetrics: true,
    products: true,
    customBlends: true,
    about: true,
    quality: true,
    blog: true,
    careers: true,
    faq: true,
    contact: true,
    liveChat: true
  },
  components: {
    heroSpotlight: true,
    socialMediaIcons: true,
    projects: true,
    services: true,
    clients: true,
    teamMembers: true,
    rfqButton: true,
    whatsappButton: true
  }
};

export const DEFAULT_SOCIAL_LINKS: SocialMediaLink[] = [
  { id: 'soc-linkedin', platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/richmount-biofuels', handle: '@richmount-biofuels', enabled: true, sortOrder: 1 },
  { id: 'soc-whatsapp', platform: 'whatsapp', label: 'WhatsApp Trade Desk', url: 'https://wa.me/918921517645', handle: '+91 8921517645', enabled: true, sortOrder: 2 },
  { id: 'soc-youtube', platform: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@richmountbiofuels', handle: '@richmountbiofuels', enabled: true, sortOrder: 3 },
  { id: 'soc-instagram', platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/richmountbiofuels', handle: '@richmountbiofuels', enabled: true, sortOrder: 4 },
  { id: 'soc-facebook', platform: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/richmountbiofuels', handle: 'Richmount Biofuels', enabled: true, sortOrder: 5 },
  { id: 'soc-x', platform: 'x', label: 'X (Twitter)', url: 'https://x.com/richmountfuels', handle: '@richmountfuels', enabled: false, sortOrder: 6 }
];

export const DEFAULT_TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: 'team-1',
    name: 'Rajeshwar K. Menon',
    role: 'Managing Director & Chief Trade Architect',
    bio: '28+ years leading international industrial commodity logistics, port infrastructure, and multi-continent solid biofuel supply chains.',
    expertise: 'Bulk Export, Incoterms & Freight Hedging'
  },
  {
    id: 'team-2',
    name: 'Dr. Evelyn Martinez-Dass',
    role: 'Chief Quality Officer & Head of Calorimetry',
    bio: 'PhD in Biomass Chemistry overseeing ASTM D5865 bomb calorimetry, elemental analysis, and SGS pre-shipment quality audits.',
    expertise: 'Fuel Chemistry, ISO 17225 & CBAM Audits'
  },
  {
    id: 'team-3',
    name: 'Alok N. Varma',
    role: 'Head of Global Supply Chain & Port Operations',
    bio: 'Directs high-volume container stuffing, moisture-barrier packing, and vessel chartering across JNPT Mumbai, Cochin, and Mundra ports.',
    expertise: 'Maritime Chartering & FCL/Breakbulk Logistics'
  }
];

export const DEFAULT_PROJECTS: ProjectShowcaseItem[] = [
  {
    id: 'proj-1',
    title: '18,000 MT/yr District Heating Biomass Supply',
    clientRegion: 'Rotterdam & Northern Europe',
    commodity: 'ENplus-Aligned 6mm Wood Pellets',
    impact: 'Reduced client Scope 1 coal emissions by 31,400 MT CO2e annually under EU CBAM.',
    year: '2025',
    imageUrl: './images/hero-export-port.jpg'
  },
  {
    id: 'proj-2',
    title: 'Anti-Clinker CFBC Boiler Fuel Transition',
    clientRegion: 'Gujarat & Western India Industrial Corridor',
    commodity: 'Custom 60:40 Groundnut & Wood Blend',
    impact: 'Eliminated furnace bed sintering and raised ash fusion temperature above 1,280°C.',
    year: '2025',
    imageUrl: './images/biomass-energy-blends.jpg'
  },
  {
    id: 'proj-3',
    title: 'High-Iodine Coconut Carbon Municipal Filtration',
    clientRegion: 'Tokyo & Osaka, Japan',
    commodity: 'Steam-Activated Granular Carbon (1,150 mg/g)',
    impact: 'Delivered 99.2% de-chlorination efficiency with >98.5% ball-pan hardness.',
    year: '2026',
    imageUrl: './images/activated-carbon-lab.jpg'
  }
];

export const DEFAULT_CLIENTS: ClientLogoItem[] = [
  { id: 'cli-1', name: 'Nordic Thermal Power Utilities', sector: 'District Heating & CHP', region: 'Europe' },
  { id: 'cli-2', name: 'Continental Cement & Kiln Group', sector: 'Cement Precalciners', region: 'EU & MENA' },
  { id: 'cli-3', name: 'Nippon Municipal Water Works', sector: 'Filtration & Activated Carbon', region: 'Japan' },
  { id: 'cli-4', name: 'Gulf Industrial Steam Terminals', sector: 'Food & Petrochemical Boilers', region: 'UAE & Oman' },
  { id: 'cli-5', name: 'Apex Automotive Iron Foundries', sector: 'Metallurgical Recarburizers', region: 'South Asia' },
  { id: 'cli-6', name: 'Mediterranean Textile Dyeing Mills', sector: 'AFBC Process Steam', region: 'Turkey & Greece' }
];

export const DEFAULT_SERVICES: ServiceOfferingItem[] = [
  {
    id: 'srv-1',
    title: 'Boiler-Matched Custom Fuel Formulation',
    summary: 'Tailored GCV, particle size, and alkali-controlled blends engineered for FBC, AFBC, CFBC, and traveling-grate stoker boilers.',
    highlight: 'Ash Fusion > 1,280°C'
  },
  {
    id: 'srv-2',
    title: 'Independent Pre-Shipment Lab Assay (SGS / BV)',
    summary: 'ASTM D5865 bomb calorimetry, moisture verification, and legalized Certificates of Analysis before container sealing.',
    highlight: '100% Lot Traceability'
  },
  {
    id: 'srv-3',
    title: 'Ocean Freight, Desiccant Packing & Chartering',
    summary: 'FCL 20ft/40ft HC containerization with moisture-barrier jumbo bags, ISPM-15 pallets, and CIF/FOB/CFR door-to-port contracts.',
    highlight: '30+ Destination Ports'
  },
  {
    id: 'srv-4',
    title: 'EU CBAM & Zero-Deforestation Carbon Dossiers',
    summary: 'Verified agricultural-residue chain-of-custody documentation simplifying European carbon border compliance.',
    highlight: 'CBAM & EUDR Ready'
  }
];

export const DEFAULT_MEDIA_ASSETS: MediaAssetRecord[] = [
  { id: 'media-hero-port', name: 'Bulk Export Maritime Port', category: 'Hero Banner', url: './images/hero-export-port.jpg', mimeType: 'image/jpeg', sizeBytes: 185000 },
  { id: 'media-pellets', name: 'Industrial Wood Pellets & Briquettes', category: 'Products', url: './images/wood-pellets-briquettes.jpg', mimeType: 'image/jpeg', sizeBytes: 162000 },
  { id: 'media-charcoal', name: 'Coconut Shell Charcoal Briquettes', category: 'Products', url: './images/coconut-charcoal.jpg', mimeType: 'image/jpeg', sizeBytes: 158000 },
  { id: 'media-agro', name: 'Agro Biomass Husks & Shells', category: 'Products', url: './images/agro-biomass-husks.jpg', mimeType: 'image/jpeg', sizeBytes: 171000 },
  { id: 'media-lab', name: 'Activated Carbon & Lab Analysis', category: 'Quality & Lab', url: './images/activated-carbon-lab.jpg', mimeType: 'image/jpeg', sizeBytes: 149000 },
  { id: 'media-blends', name: 'Engineered Biomass Fuel Blends', category: 'Services', url: './images/biomass-energy-blends.jpg', mimeType: 'image/jpeg', sizeBytes: 164000 }
];

export const DEFAULT_CHAT_SESSIONS: ChatSession[] = [
  {
    id: 'sess-101',
    contactIdentifier: 'm.weber@steag-fernwaerme.de',
    customerName: 'Markus Weber',
    customerEmail: 'm.weber@steag-fernwaerme.de',
    customerCompany: 'Steag Fernwärme GmbH',
    customerCountry: 'Germany',
    status: 'waiting_agent',
    priority: 'urgent',
    tags: ['Bulk RFQ', 'CIF Rotterdam', 'Wood Pellets 6mm'],
    adminNotes: 'Needs immediate CIF Rotterdam price for 3,500 MT test shipment. Asking for ENplus-A1 laboratory certificate & ash fusion data.',
    assignedAgent: 'Sarah Jenkins (Senior Trade Desk)',
    lastMessageText: 'Can you confirm if you can guarantee ash content <0.7% on dry basis for the 3,500 MT lot to Rotterdam?',
    lastMessageTime: '2026-09-09T18:45:00.000Z',
    unreadAdminCount: 1,
    unreadCustomerCount: 0
  },
  {
    id: 'sess-102',
    contactIdentifier: 'tariq@emiratesbiopower.ae',
    customerName: 'Tariq Al-Hashimi',
    customerEmail: 'tariq@emiratesbiopower.ae',
    customerCompany: 'Emirates Bio Power LLC',
    customerCountry: 'UAE',
    status: 'active',
    priority: 'normal',
    tags: ['CNSL Oil', 'FOB Cochin', 'Marine Boiler'],
    adminNotes: 'Inquired about raw CNSL (Cashew Nut Shell Liquid) in flexibags or ISO tanks. Destination Jebel Ali.',
    assignedAgent: 'Alex Morgan (Logistics & Chartering)',
    lastMessageText: 'We have prepared the drum vs ISO container comparison sheet and sent it to your registered email.',
    lastMessageTime: '2026-09-09T16:20:00.000Z',
    unreadAdminCount: 0,
    unreadCustomerCount: 1
  }
];
