import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowRight,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  FileText,
  Plus,
  Ship,
  Globe2,
  TrendingUp,
  Award,
  ShieldCheck,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  MEDIA_ASSETS,
  resolveHeroSlideImage,
  resolveProductImage
} from '../utils/mediaAssets';
import { ResilientImage } from './ResilientImage';

interface HeroCommodityTile {
  key: string;
  label: string;
  shortSpec: string;
  calorific: string;
  moisture: string;
  hsCode: string;
  productMatchId: string;
  categoryMatch: string;
  image: string;
  alt: string;
}

const HERO_COMMODITY_TILES: HeroCommodityTile[] = [
  {
    key: 'pellets',
    label: 'Wood Pellets',
    shortSpec: 'ENplus-A1 · 6mm / 8mm',
    calorific: '4,500–4,900 kcal/kg',
    moisture: '< 8.5% Moisture',
    hsCode: '4401.31.00',
    productMatchId: 'prod-wood-pellets',
    categoryMatch: 'Bio Fuels & Biomass Energy',
    image: MEDIA_ASSETS.woodPelletsBriquettes,
    alt: 'ENplus-A1 compressed industrial hardwood wood pellets and 90mm briquettes'
  },
  {
    key: 'briquettes',
    label: '90mm Briquettes',
    shortSpec: 'High-Density · Binder-Free',
    calorific: '4,400–4,800 kcal/kg',
    moisture: '< 8.0% Moisture',
    hsCode: '4401.32.00',
    productMatchId: 'prod-briquettes-pellets',
    categoryMatch: 'Bio Fuels & Biomass Energy',
    image: MEDIA_ASSETS.woodPelletsBriquettes,
    alt: 'High-pressure extruded 90mm biomass briquettes for industrial boilers'
  },
  {
    key: 'chips',
    label: 'G30/G50 Wood Chips',
    shortSpec: 'Screened · FBC Boiler Grade',
    calorific: '3,800–4,500 kcal/kg',
    moisture: '15–25% Air Dried',
    hsCode: '4401.22.00',
    productMatchId: 'prod-industrial-wood-chips',
    categoryMatch: 'Customized Biomass Blends',
    image: MEDIA_ASSETS.woodChipsBlend,
    alt: 'Screened G30 and G50 hardwood industrial biomass wood chips in inspection tray'
  },
  {
    key: 'agro',
    label: 'Agro-Residue Husks',
    shortSpec: 'Groundnut & Coffee Shell',
    calorific: '4,000–4,800 kcal/kg',
    moisture: '8–12% Moisture',
    hsCode: '1202.42.00',
    productMatchId: 'prod-groundnut-shell',
    categoryMatch: 'Bio Fuels & Biomass Energy',
    image: MEDIA_ASSETS.agroBiomassHusks,
    alt: 'Sun-dried crushed groundnut shells and coffee husks in export warehouse'
  },
  {
    key: 'charcoal',
    label: 'Coconut Charcoal',
    shortSpec: 'Smokeless · White Ash <2.5%',
    calorific: '7,500–8,000 kcal/kg',
    moisture: '< 6.0% Moisture',
    hsCode: '4402.90.10',
    productMatchId: 'prod-coconut-charcoal-briquettes',
    categoryMatch: 'Coconut Charcoal & Briquettes',
    image: MEDIA_ASSETS.coconutCharcoal,
    alt: 'Smokeless hexagonal and cube coconut shell charcoal briquettes'
  },
  {
    key: 'carbon',
    label: 'Activated Carbon',
    shortSpec: 'Iodine 1,150+ · PAC & GAC',
    calorific: '90% Fixed Carbon',
    moisture: '< 5.0% Moisture',
    hsCode: '3802.10.00',
    productMatchId: 'prod-act-carbon-granular',
    categoryMatch: 'Activated Carbon & Foundry Chips',
    image: MEDIA_ASSETS.activatedCarbonLab,
    alt: 'Steam-activated granular and powdered carbon inside ASTM laboratory test sieve'
  }
];

const SLIDE_DURATION_MS = 7500;

export const HeroShowcase: React.FC = () => {
  const {
    setActiveModal,
    metrics,
    siteContent,
    products,
    setSelectedProduct,
    setSelectedCategory,
    addToRFQ
  } = useApp();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeTileIdx, setActiveTileIdx] = useState(0);
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);

  const defaultSlides = useMemo(
    () => [
      {
        chapterLabel: 'Global Biomass Export',
        badge: 'ISO 9001 & 14001 Certified · Direct Port Dispatch',
        title: 'Industrial Biomass & Clean Bio-Fuels for Global Industry',
        sub: 'Direct manufacturers, processors, and maritime exporters of laboratory-audited solid biofuels engineered to replace thermal coal.',
        highlight:
          '4,200–8,000 kcal/kg verified calorific density · Zero sulfur emissions · FCL & chartered breakbulk dispatch from JNPT & Cochin.',
        ctaText: 'Build Proforma RFQ',
        ctaAction: () => setActiveModal('rfq'),
        secondaryText: 'Explore Commodity Catalog',
        secondaryLink: '#products',
        imageUrl: MEDIA_ASSETS.heroExportPort,
        defaultTileIndex: 0
      },
      {
        chapterLabel: 'Boiler Fuel Blends',
        badge: 'ASTM D5865 Lab Audited · Anti-Clinker Formulations',
        title: 'Engineered Biomass Fuel Blends Calibrated to Your Boiler',
        sub: 'Stoichiometric multi-source solid fuel formulations matched to your combustion grate, pneumatic feed, and emission ceilings.',
        highlight:
          'Calibrated for FBC, AFBC, CFBC, Stoker & Rotary Kilns · Ash fusion temperature > 1,280°C prevents slagging & downtime.',
        ctaText: 'Formulate Custom Blend',
        ctaAction: () => {
          const el = document.getElementById('custom-blends');
          el?.scrollIntoView({ behavior: 'smooth' });
        },
        secondaryText: 'Inspect Boiler Specs',
        secondaryLink: '#custom-blends',
        imageUrl: MEDIA_ASSETS.woodPelletsBriquettes,
        defaultTileIndex: 2
      },
      {
        chapterLabel: 'Charcoal & Carbon',
        badge: 'Metallurgical & Filtration Grade · 65,500 MT Annual Capacity',
        title: 'Coconut Shell Charcoal & Steam-Activated Carbon Media',
        sub: 'Smokeless 7,500–8,000 kcal/kg briquettes, foundry recarburizer chips, and high-iodine PAC/GAC adsorption media.',
        highlight:
          '25,000 MT/yr foundry chips for automotive iron castings · Iodine 1,150+ mg/g PAC & GAC for water, sugar & vapor purification.',
        ctaText: 'Inspect Lab Standards',
        ctaAction: () => {
          const el = document.getElementById('quality-center');
          el?.scrollIntoView({ behavior: 'smooth' });
        },
        secondaryText: 'Request Bulk Sample',
        secondaryLink: '#contact',
        imageUrl: MEDIA_ASSETS.coconutCharcoal,
        defaultTileIndex: 4
      }
    ],
    [setActiveModal]
  );

  const slides = useMemo(() => {
    if (siteContent?.heroSlides && siteContent.heroSlides.length > 0) {
      return siteContent.heroSlides.map((s, idx) => ({
        ...s,
        chapterLabel:
          s.chapterLabel ||
          defaultSlides[idx % defaultSlides.length]?.chapterLabel ||
          `Export Division 0${idx + 1}`,
        imageUrl: resolveHeroSlideImage(s, idx),
        secondaryLink: idx === 1 ? '#custom-blends' : idx === 2 ? '#contact' : '#products',
        ctaAction: () => {
          if (idx === 1) {
            document.getElementById('custom-blends')?.scrollIntoView({ behavior: 'smooth' });
          } else if (idx === 2) {
            document.getElementById('quality-center')?.scrollIntoView({ behavior: 'smooth' });
          } else {
            setActiveModal('rfq');
          }
        },
        defaultTileIndex: idx === 0 ? 0 : idx === 1 ? 2 : 4
      }));
    }
    return defaultSlides;
  }, [siteContent?.heroSlides, defaultSlides, setActiveModal]);

  const safeSlideIdx = currentSlide % slides.length;
  const slide = slides[safeSlideIdx];

  // Auto-advance with smooth progress tracking
  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tickMs = 50;
    const step = (tickMs / SLIDE_DURATION_MS) * 100;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setCurrentSlide((curr) => (curr + 1) % slides.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);

    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const goToSlide = (idx: number) => {
    const nextIdx = (idx + slides.length) % slides.length;
    setCurrentSlide(nextIdx);
    setProgress(0);
    const linkedTile = slides[nextIdx]?.defaultTileIndex;
    if (typeof linkedTile === 'number') {
      setActiveTileIdx(linkedTile);
    }
  };

  const activeTile = HERO_COMMODITY_TILES[activeTileIdx];
  const matchedProduct = useMemo(() => {
    return (
      products.find((p) => p.id === activeTile.productMatchId) ||
      products.find((p) => p.category === activeTile.categoryMatch) ||
      products[0]
    );
  }, [products, activeTile]);

  const activeSpotlightImage = matchedProduct
    ? resolveProductImage(matchedProduct)
    : activeTile.image;

  const handleInspectSpotlight = () => {
    if (matchedProduct) {
      setSelectedProduct(matchedProduct);
      setActiveModal('product-detail');
    }
  };

  const handleQuickAddSpotlight = () => {
    if (matchedProduct) {
      addToRFQ(matchedProduct);
      setJustAddedKey(activeTile.key);
      setTimeout(() => setJustAddedKey(null), 2000);
    }
  };

  const handleFilterCategory = (category: string) => {
    setSelectedCategory(category);
    const el = document.getElementById('products');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative bg-[#f4f7f1] pt-4 sm:pt-6 pb-10 sm:pb-14 border-b border-[#dde7d8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Full-Bleed Cinematic Photographic Hero Stage */}
        <div
          className="relative rounded-3xl overflow-hidden bg-[#0e2214] text-white shadow-2xl border border-[#23482c]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Cross-Fading Realistic Photographic Backdrop Layers */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            {slides.map((s, idx) => {
              const isActive = idx === safeSlideIdx;
              return (
                <div
                  key={idx}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <ResilientImage
                    src={s.imageUrl}
                    alt={s.title}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className={`w-full h-full object-cover object-center transition-transform duration-[8000ms] ease-out motion-reduce:transition-none ${
                      isActive ? 'scale-[1.04]' : 'scale-100'
                    }`}
                  />
                </div>
              );
            })}

            {/* Measured Directional Scrim for High-Contrast Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a1c0f]/95 via-[#0f2917]/84 to-[#0a1c0f]/62" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08170c]/92 via-transparent to-[#0a1c0f]/35" />
          </div>

          {/* Main 2-Column Hero Grid */}
          <div className="relative z-10 px-5 sm:px-9 lg:px-12 pt-8 sm:pt-12 lg:pt-14 pb-6 sm:pb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Column: Editorial Headline, Engineering Spec Line & Primary Conversion */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4 sm:space-y-5">
                  {/* Quiet Unboxed Editorial Kicker (Zero-Pill Discipline) */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-wide text-[#f5b342]">
                    <span>0{safeSlideIdx + 1} / 0{slides.length}</span>
                    <span className="text-white/35" aria-hidden="true">·</span>
                    <span className="text-[#f5c869]">{slide.badge}</span>
                  </div>

                  {/* Balanced Display Headline */}
                  <h1
                    className="font-heading font-extrabold tracking-tight text-white leading-[1.08]"
                    style={{
                      fontSize: 'clamp(2rem, 3.6vw, 3.35rem)',
                      textWrap: 'balance'
                    }}
                  >
                    {slide.title}
                  </h1>

                  {/* Concrete Value Proposition */}
                  <p className="text-white/85 text-sm sm:text-base lg:text-[17px] leading-relaxed max-w-2xl font-normal">
                    {slide.sub}
                  </p>

                  {/* Clean Hairline Engineering Callout (No Thick Left Border, No Pill Spam) */}
                  <div className="border-y border-white/15 py-3.5 max-w-2xl">
                    <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed tabular-nums">
                      {slide.highlight}
                    </p>
                  </div>
                </div>

                {/* Actions + Maritime Dispatch Assurance */}
                <div className="space-y-4 pt-1">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={slide.ctaAction}
                      className="inline-flex items-center justify-center gap-2.5 bg-[#f5b342] hover:bg-[#e5a22f] text-[#112415] font-bold px-6 py-3.5 rounded-xl text-sm transition-all duration-200 shadow-lg hover:shadow-xl cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5b342]"
                    >
                      <FileSpreadsheet className="w-4 h-4 shrink-0" />
                      <span>{slide.ctaText}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>

                    <a
                      href={slide.secondaryLink}
                      className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-all duration-200 border border-white/25 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{slide.secondaryText}</span>
                    </a>
                  </div>

                  {/* Subtle Logistics Trust Line */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/75 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Ship className="w-3.5 h-3.5 text-[#f5b342]" />
                      <span>FOB · CIF · CFR · Breakbulk Charters</span>
                    </span>
                    <span className="text-white/30" aria-hidden="true">·</span>
                    <span>JNPT Mumbai &amp; Cochin Port Terminals</span>
                    <span className="text-white/30" aria-hidden="true">·</span>
                    <span>SGS &amp; Bureau Veritas Pre-Shipment COA</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Real-Photo Commodity Spotlight Deck */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="bg-[#0d2113]/80 backdrop-blur-xl rounded-2xl border border-white/15 overflow-hidden flex flex-col h-full shadow-2xl">
                  {/* Live Realistic Commodity Photograph Viewport */}
                  <div className="relative h-52 sm:h-56 lg:h-56 w-full overflow-hidden bg-[#132c19]">
                    <ResilientImage
                      src={activeSpotlightImage}
                      alt={activeTile.alt}
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c10] via-[#0b1c10]/30 to-transparent" />

                    {/* Clean Overlay Metadata (Unboxed Typography) */}
                    <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-white/90 tabular-nums">
                      <span className="bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15">
                        HS {matchedProduct?.hsCode || activeTile.hsCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleFilterCategory(activeTile.categoryMatch)}
                        className="text-[#f5c869] hover:text-white font-sans font-semibold transition cursor-pointer bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15"
                      >
                        Filter Category →
                      </button>
                    </div>

                    <div className="absolute bottom-3.5 left-4 right-4">
                      <p className="text-[11px] font-medium text-[#f5c869] tracking-wide">
                        {activeTile.shortSpec}
                      </p>
                      <h2 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug line-clamp-1 mt-0.5">
                        {matchedProduct?.name || activeTile.label}
                      </h2>
                    </div>
                  </div>

                  {/* Technical Spec Readout & Instant Actions */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div className="grid grid-cols-2 gap-3 pb-3 border-b border-white/10 text-xs tabular-nums">
                      <div>
                        <span className="text-[11px] text-white/60 block">Calorific Energy</span>
                        <span className="font-bold text-[#f5b342] text-sm">
                          {matchedProduct?.calorificValue || activeTile.calorific}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] text-white/60 block">Moisture / Assay</span>
                        <span className="font-bold text-white text-sm">
                          {matchedProduct?.moisture || activeTile.moisture}
                        </span>
                      </div>
                    </div>

                    {/* 6 Realistic Thumbnail Selectors */}
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-white/65 mb-2">
                        <span className="font-semibold text-white/85">Select Commodity Line</span>
                        <span className="tabular-nums">{activeTileIdx + 1} of {HERO_COMMODITY_TILES.length}</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        {HERO_COMMODITY_TILES.map((tile, idx) => {
                          const selected = idx === activeTileIdx;
                          return (
                            <button
                              key={tile.key}
                              type="button"
                              onClick={() => setActiveTileIdx(idx)}
                              className={`group relative rounded-xl overflow-hidden h-14 text-left transition-all duration-200 cursor-pointer border focus-visible:outline-2 focus-visible:outline-[#f5b342] ${
                                selected
                                  ? 'border-[#f5b342] ring-1 ring-[#f5b342]/60'
                                  : 'border-white/15 opacity-80 hover:opacity-100 hover:border-white/40'
                              }`}
                            >
                              <ResilientImage
                                src={tile.image}
                                alt={tile.label}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div
                                className={`absolute inset-0 transition-colors ${
                                  selected
                                    ? 'bg-gradient-to-t from-[#0b1c10]/90 via-[#0b1c10]/35 to-transparent'
                                    : 'bg-gradient-to-t from-black/85 via-black/40 to-black/15'
                                }`}
                              />
                              <span className="absolute bottom-1.5 left-2 right-1.5 text-[10px] font-bold text-white truncate leading-tight">
                                {tile.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Quick TDS + RFQ Buttons */}
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={handleInspectSpotlight}
                        className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-2.5 px-3 rounded-lg border border-white/20 transition cursor-pointer whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#f5b342]" />
                        <span>View Data Sheet</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleQuickAddSpotlight}
                        className="inline-flex items-center justify-center gap-1.5 bg-[#2a6e3a] hover:bg-[#348446] text-white text-xs font-bold py-2.5 px-3 rounded-lg transition cursor-pointer whitespace-nowrap"
                      >
                        {justAddedKey === activeTile.key ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#f5b342]" />
                            <span>Added to RFQ</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-[#f5b342]" />
                            <span>Add to RFQ</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Architectural Chapter Rail & Playback Controls */}
            <div className="mt-7 pt-5 border-t border-white/15 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                {slides.map((s, idx) => {
                  const isActive = idx === safeSlideIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`text-left group cursor-pointer rounded-xl px-3.5 py-2.5 transition-colors border ${
                        isActive
                          ? 'bg-white/12 border-white/25'
                          : 'bg-transparent border-white/10 hover:bg-white/5 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`text-xs font-bold truncate ${
                            isActive ? 'text-white' : 'text-white/70 group-hover:text-white'
                          }`}
                        >
                          0{idx + 1}. {s.chapterLabel}
                        </span>
                      </div>
                      <div className="h-[3px] w-full bg-white/15 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#f5b342] origin-left transition-transform duration-100 ease-linear"
                          style={{
                            transform: `scaleX(${isActive ? Math.max(0.06, progress / 100) : 0})`
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Playback & Arrow Controls */}
              <div className="flex items-center justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition cursor-pointer"
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                >
                  {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(safeSlideIdx - 1)}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(safeSlideIdx + 1)}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip Below Hero Split */}
        <div className="mt-5 sm:mt-6 bg-white rounded-2xl border border-[#dce7d7] shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#e8efe5]">
          <div className="p-4 sm:p-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#eef5ea] text-[#1b4d27] flex items-center justify-center shrink-0">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-heading text-xl sm:text-2xl font-extrabold text-[#172e18] tabular-nums">
                {metrics.countriesExported}+
              </div>
              <div className="text-xs font-medium text-gray-600">Destination Port Markets</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#eef5ea] text-[#1b4d27] flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="font-heading text-xl sm:text-2xl font-extrabold text-[#172e18] tabular-nums">
                {(metrics.annualTonnageMT / 1000).toFixed(0)}k+ MT
              </div>
              <div className="text-xs font-medium text-gray-600">Annual Export Tonnage</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#fdf4e3] text-[#b97a10] flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="font-heading text-xl sm:text-2xl font-extrabold text-[#172e18] tabular-nums">
                {metrics.qualityAccreditations}+
              </div>
              <div className="text-xs font-medium text-gray-600">ISO &amp; Lab Accreditations</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#eef5ea] text-[#1b4d27] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-heading text-xl sm:text-2xl font-extrabold text-[#172e18] tabular-nums">
                {(metrics.co2OffsetMT / 1000).toFixed(0)}k MT
              </div>
              <div className="text-xs font-medium text-gray-600">Fossil CO₂ Emissions Displaced</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
