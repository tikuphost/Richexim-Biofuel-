import heroExportPortImg from '../assets/images/hero_biomass_export_port_1798291143718.jpg';
import woodPelletsBriquettesImg from '../assets/images/product_wood_pellets_briquettes_1798291144984.jpg';
import coconutCharcoalImg from '../assets/images/product_coconut_charcoal_1798291145844.jpg';
import woodChipsBlendImg from '../assets/images/product_wood_chips_blend_1798291147730.jpg';
import agroBiomassHusksImg from '../assets/images/product_agro_biomass_husks_1798291148650.jpg';
import activatedCarbonLabImg from '../assets/images/product_activated_carbon_lab_1798291149282.jpg';

export const MEDIA_ASSETS = {
  heroExportPort: heroExportPortImg,
  woodPelletsBriquettes: woodPelletsBriquettesImg,
  coconutCharcoal: coconutCharcoalImg,
  woodChipsBlend: woodChipsBlendImg,
  agroBiomassHusks: agroBiomassHusksImg,
  activatedCarbonLab: activatedCarbonLabImg
} as const;

export const PUBLIC_IMAGE_PATHS = {
  heroExportPort: './images/hero-export-port.jpg',
  woodPelletsBriquettes: './images/wood-pellets-briquettes.jpg',
  coconutCharcoal: './images/coconut-charcoal.jpg',
  woodChipsBlend: './images/wood-chips-blend.jpg',
  agroBiomassHusks: './images/agro-biomass-husks.jpg',
  activatedCarbonLab: './images/activated-carbon-lab.jpg'
} as const;

export interface CuratedMediaItem {
  id: string;
  name: string;
  category: string;
  url: string;
  previewSrc: string;
  alt: string;
}

export const CURATED_PORTAL_MEDIA: CuratedMediaItem[] = [
  {
    id: 'export-port',
    name: 'Deep-Water Biomass Export Terminal',
    category: 'Maritime Logistics',
    url: PUBLIC_IMAGE_PATHS.heroExportPort,
    previewSrc: MEDIA_ASSETS.heroExportPort,
    alt: 'Bulk biomass export seaport terminal with ocean cargo ship, silos, and staged jumbo FIBC bags'
  },
  {
    id: 'pellets-briquettes',
    name: 'ENplus-A1 Wood Pellets & 90mm Briquettes',
    category: 'Solid Biofuels',
    url: PUBLIC_IMAGE_PATHS.woodPelletsBriquettes,
    previewSrc: MEDIA_ASSETS.woodPelletsBriquettes,
    alt: 'Compressed hardwood biomass wood pellets and cylindrical 90mm industrial briquettes'
  },
  {
    id: 'coconut-charcoal',
    name: 'Smokeless Coconut Shell Charcoal Briquettes',
    category: 'Charcoal & Metallurgy',
    url: PUBLIC_IMAGE_PATHS.coconutCharcoal,
    previewSrc: MEDIA_ASSETS.coconutCharcoal,
    alt: 'Matte black hexagonal and cube coconut shell charcoal briquettes alongside carbonized shell'
  },
  {
    id: 'wood-chips-blend',
    name: 'Screened G30/G50 Wood Chips & FBC Blend',
    category: 'Boiler Engineering',
    url: PUBLIC_IMAGE_PATHS.woodChipsBlend,
    previewSrc: MEDIA_ASSETS.woodChipsBlend,
    alt: 'Screened industrial hardwood biomass wood chips in stainless steel inspection tray'
  },
  {
    id: 'agro-biomass',
    name: 'Groundnut Shell & Coffee Husk Biomass',
    category: 'Agro-Residue Fuels',
    url: PUBLIC_IMAGE_PATHS.agroBiomassHusks,
    previewSrc: MEDIA_ASSETS.agroBiomassHusks,
    alt: 'Sun-dried groundnut shells and processed coffee husks staged inside dehumidified export warehouse'
  },
  {
    id: 'activated-carbon-lab',
    name: 'Activated Carbon (GAC/PAC) & ASTM Lab QC',
    category: 'Filtration & Lab QA',
    url: PUBLIC_IMAGE_PATHS.activatedCarbonLab,
    previewSrc: MEDIA_ASSETS.activatedCarbonLab,
    alt: 'Granular activated carbon in stainless ASTM mesh sieve beside powdered activated carbon beaker'
  }
];

const PUBLIC_TO_BUNDLED_MAP: Record<string, string> = {
  './images/hero-export-port.jpg': MEDIA_ASSETS.heroExportPort,
  '/images/hero-export-port.jpg': MEDIA_ASSETS.heroExportPort,
  './images/wood-pellets-briquettes.jpg': MEDIA_ASSETS.woodPelletsBriquettes,
  '/images/wood-pellets-briquettes.jpg': MEDIA_ASSETS.woodPelletsBriquettes,
  './images/coconut-charcoal.jpg': MEDIA_ASSETS.coconutCharcoal,
  '/images/coconut-charcoal.jpg': MEDIA_ASSETS.coconutCharcoal,
  './images/wood-chips-blend.jpg': MEDIA_ASSETS.woodChipsBlend,
  '/images/wood-chips-blend.jpg': MEDIA_ASSETS.woodChipsBlend,
  './images/agro-biomass-husks.jpg': MEDIA_ASSETS.agroBiomassHusks,
  '/images/agro-biomass-husks.jpg': MEDIA_ASSETS.agroBiomassHusks,
  './images/activated-carbon-lab.jpg': MEDIA_ASSETS.activatedCarbonLab,
  '/images/activated-carbon-lab.jpg': MEDIA_ASSETS.activatedCarbonLab
};

const isLegacyPlaceholderUrl = (url?: string): boolean => {
  if (!url || !url.trim()) return true;
  return (
    url.includes('images.unsplash.com') ||
    url.includes('picsum.photos') ||
    url.includes('placeholder.com')
  );
};

export function resolveKnownAssetUrl(url?: string, fallback: string = MEDIA_ASSETS.woodPelletsBriquettes): string {
  if (!url || isLegacyPlaceholderUrl(url)) {
    return fallback;
  }
  const trimmed = url.trim();
  if (PUBLIC_TO_BUNDLED_MAP[trimmed]) {
    return PUBLIC_TO_BUNDLED_MAP[trimmed];
  }
  return trimmed;
}

export function resolveProductImage(product: {
  id?: string;
  name?: string;
  category?: string;
  subCategory?: string;
  imageUrl?: string;
}): string {
  // Respect custom uploaded/local non-legacy images first
  if (product.imageUrl && !isLegacyPlaceholderUrl(product.imageUrl)) {
    return resolveKnownAssetUrl(product.imageUrl);
  }

  const haystack = `${product.id || ''} ${product.name || ''} ${product.category || ''} ${product.subCategory || ''}`.toLowerCase();

  if (
    haystack.includes('activated carbon') ||
    haystack.includes('pac') ||
    haystack.includes('gac') ||
    haystack.includes('filtration') ||
    haystack.includes('purification') ||
    haystack.includes('powdered')
  ) {
    return MEDIA_ASSETS.activatedCarbonLab;
  }

  if (
    haystack.includes('charcoal') ||
    haystack.includes('foundry') ||
    haystack.includes('metallurg') ||
    haystack.includes('coconut')
  ) {
    return MEDIA_ASSETS.coconutCharcoal;
  }

  if (
    haystack.includes('groundnut') ||
    haystack.includes('coffee') ||
    haystack.includes('husk') ||
    haystack.includes('agro biomass')
  ) {
    return MEDIA_ASSETS.agroBiomassHusks;
  }

  if (
    haystack.includes('chip') ||
    haystack.includes('fbc') ||
    haystack.includes('pulverized')
  ) {
    return MEDIA_ASSETS.woodChipsBlend;
  }

  if (
    haystack.includes('pellet') ||
    haystack.includes('briquette') ||
    haystack.includes('stoker')
  ) {
    return MEDIA_ASSETS.woodPelletsBriquettes;
  }

  return MEDIA_ASSETS.heroExportPort;
}

export function resolveHeroSlideImage(slide: { imageUrl?: string; title?: string; badge?: string }, index: number): string {
  if (slide.imageUrl && !isLegacyPlaceholderUrl(slide.imageUrl)) {
    return resolveKnownAssetUrl(slide.imageUrl);
  }

  const text = `${slide.title || ''} ${slide.badge || ''}`.toLowerCase();
  if (text.includes('charcoal') || text.includes('carbon') || text.includes('metallurg')) {
    return MEDIA_ASSETS.coconutCharcoal;
  }
  if (text.includes('blend') || text.includes('boiler') || text.includes('briquette') || text.includes('pellet')) {
    return MEDIA_ASSETS.woodPelletsBriquettes;
  }
  if (text.includes('chip') || text.includes('agro')) {
    return MEDIA_ASSETS.woodChipsBlend;
  }

  const byIndex = [
    MEDIA_ASSETS.heroExportPort,
    MEDIA_ASSETS.woodPelletsBriquettes,
    MEDIA_ASSETS.coconutCharcoal
  ];
  return byIndex[index % byIndex.length];
}

export function resolveArticleImage(category?: string, title?: string): string {
  const haystack = `${category || ''} ${title || ''}`.toLowerCase();

  if (haystack.includes('maritime') || haystack.includes('freight') || haystack.includes('cbam') || haystack.includes('supply chain') || haystack.includes('cif') || haystack.includes('fob')) {
    return MEDIA_ASSETS.heroExportPort;
  }
  if (haystack.includes('coconut') || haystack.includes('charcoal') || haystack.includes('smelter')) {
    return MEDIA_ASSETS.coconutCharcoal;
  }
  if (haystack.includes('activated carbon') || haystack.includes('lab') || haystack.includes('quality') || haystack.includes('astm') || haystack.includes('ash')) {
    return MEDIA_ASSETS.activatedCarbonLab;
  }
  if (haystack.includes('harvest') || haystack.includes('crop') || haystack.includes('husk') || haystack.includes('shell')) {
    return MEDIA_ASSETS.agroBiomassHusks;
  }
  if (haystack.includes('fbc') || haystack.includes('chip') || haystack.includes('blend')) {
    return MEDIA_ASSETS.woodChipsBlend;
  }
  return MEDIA_ASSETS.woodPelletsBriquettes;
}

export function resolveBlendPreviewImage(particleSize: string, applicationArea: string): string {
  const text = `${particleSize} ${applicationArea}`.toLowerCase();
  if (text.includes('steel') || text.includes('metallurg') || text.includes('charcoal')) {
    return MEDIA_ASSETS.coconutCharcoal;
  }
  if (text.includes('chip') || text.includes('10 – 25') || text.includes('10-25') || text.includes('fluidized')) {
    return MEDIA_ASSETS.woodChipsBlend;
  }
  return MEDIA_ASSETS.woodPelletsBriquettes;
}
