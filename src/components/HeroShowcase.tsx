import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowRight,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Ship,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MEDIA_ASSETS, resolveHeroSlideImage } from '../utils/mediaAssets';
import { ResilientImage } from './ResilientImage';

const SLIDE_DURATION_MS = 7500;

export const HeroShowcase: React.FC = () => {
  const { setActiveModal, metrics, siteContent, sectionVisibility } = useApp();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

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
        imageUrl: MEDIA_ASSETS.heroExportPort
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
        imageUrl: MEDIA_ASSETS.woodPelletsBriquettes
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
        imageUrl: MEDIA_ASSETS.coconutCharcoal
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
        }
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
  };

  const handleScrollDown = () => {
    const el = document.getElementById('products') || document.getElementById('custom-blends');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-label="Richmount Biofuels Global Export Showcase"
      className="relative w-full min-h-[calc(100svh-96px)] lg:min-h-[calc(100vh-104px)] flex flex-col justify-between overflow-hidden bg-[#08160c] text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Screen Edge-to-Edge Cross-Fading Photographic Backdrop */}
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
                className={`w-full h-full object-cover object-center transition-transform duration-[9000ms] ease-out motion-reduce:transition-none ${
                  isActive ? 'scale-[1.05]' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Measured Editorial Scrim: High Contrast on Copy, Open Photographic Depth on Right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06140a]/92 via-[#091d0f]/72 to-[#06140a]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051008]/95 via-transparent to-[#051008]/40" />
      </div>

      {/* Main Centered Full-Screen Editorial Content Stage */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl space-y-6 sm:space-y-7">
            {/* Unboxed Editorial Slide Index & Accreditation Line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-semibold tracking-wide text-[#f5b342] tabular-nums">
              <span>
                0{safeSlideIdx + 1} / 0{slides.length}
              </span>
              <span className="text-white/35" aria-hidden="true">
                ·
              </span>
              <span className="text-[#f7cf7d]">{slide.badge}</span>
            </div>

            {/* Commanding Display Headline */}
            <h1
              className="font-heading font-extrabold tracking-tight text-white leading-[1.05]"
              style={{
                fontSize: 'clamp(2.35rem, 4.6vw, 4.15rem)',
                textWrap: 'balance'
              }}
            >
              {slide.title}
            </h1>

            {/* Concrete Value Proposition */}
            <p className="text-white/85 text-base sm:text-lg lg:text-[19px] leading-relaxed max-w-2xl font-normal tracking-[0.005em]">
              {slide.sub}
            </p>

            {/* Hairline Engineering Specification Statement */}
            <div className="border-y border-white/15 py-4 max-w-2xl">
              <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed tabular-nums">
                {slide.highlight}
              </p>
            </div>

            {/* Primary & Secondary Conversion Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              {(safeSlideIdx !== 0 || sectionVisibility.components.rfqButton) && (
                <button
                  type="button"
                  onClick={slide.ctaAction}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#f5b342] hover:bg-[#e5a22f] text-[#102214] font-bold px-7 py-4 rounded-xl text-sm transition-colors duration-200 shadow-lg cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5b342]"
                >
                  <FileSpreadsheet className="w-4 h-4 shrink-0" />
                  <span>{slide.ctaText}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}

              <a
                href={slide.secondaryLink}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold px-7 py-4 rounded-xl text-sm transition-colors duration-200 border border-white/25 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{slide.secondaryText}</span>
              </a>
            </div>

            {/* Quiet Maritime Assurance Metadata */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-[13px] text-white/75 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Ship className="w-3.5 h-3.5 text-[#f5b342] shrink-0" />
                <span>FOB · CIF · CFR · Breakbulk Charters</span>
              </span>
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              <span>JNPT Mumbai &amp; Cochin Port Terminals</span>
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              <span>SGS &amp; Bureau Veritas Pre-Shipment COA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Full-Width Bottom Architectural Dock: Chapter Rail + Quantitative Proof */}
      <div className="relative z-10 w-full bg-[#06130a]/80 backdrop-blur-md border-t border-white/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Chapter Progress Rail & Playback Controls */}
          <div className="py-4 sm:py-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 flex-1">
              {slides.map((s, idx) => {
                const isActive = idx === safeSlideIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className="text-left group cursor-pointer py-1.5 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b342]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-xs sm:text-[13px] font-semibold truncate transition-colors tabular-nums ${
                          isActive
                            ? 'text-white'
                            : 'text-white/55 group-hover:text-white/90'
                        }`}
                      >
                        0{idx + 1}. {s.chapterLabel}
                      </span>
                    </div>
                    <div className="h-[2px] w-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full bg-[#f5b342] origin-left transition-transform duration-100 ease-linear"
                        style={{
                          transform: `scaleX(${isActive ? Math.max(0.05, progress / 100) : 0})`
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Playback, Arrow & Scroll Controls */}
            <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={handleScrollDown}
                className="inline-flex md:hidden items-center gap-1.5 text-xs font-medium text-white/75 hover:text-white transition cursor-pointer"
              >
                <span>Explore Catalog</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className="w-10 h-10 rounded-lg bg-white/8 hover:bg-white/18 border border-white/15 text-white flex items-center justify-center transition cursor-pointer"
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                >
                  {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(safeSlideIdx - 1)}
                  className="w-10 h-10 rounded-lg bg-white/8 hover:bg-white/18 border border-white/15 text-white flex items-center justify-center transition cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(safeSlideIdx + 1)}
                  className="w-10 h-10 rounded-lg bg-white/8 hover:bg-white/18 border border-white/15 text-white flex items-center justify-center transition cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quantitative Export Proof Strip (Toggleable via Dashboard -> Sections & Visibility) */}
          {sectionVisibility.sections.heroMetrics && (
            <div className="border-t border-white/10 py-4 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6 lg:divide-x lg:divide-white/12">
              <div className="lg:pr-6">
                <div className="font-heading text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                  {metrics.countriesExported}+
                </div>
                <div className="text-xs text-white/65 mt-0.5">Destination Port Markets</div>
              </div>

              <div className="lg:px-6">
                <div className="font-heading text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                  {(metrics.annualTonnageMT / 1000).toFixed(0)}k+ MT
                </div>
                <div className="text-xs text-white/65 mt-0.5">Annual Export Tonnage</div>
              </div>

              <div className="lg:px-6">
                <div className="font-heading text-xl sm:text-2xl font-extrabold text-[#f5b342] tabular-nums">
                  {metrics.qualityAccreditations}+
                </div>
                <div className="text-xs text-white/65 mt-0.5">ISO &amp; Lab Accreditations</div>
              </div>

              <div className="lg:pl-6">
                <div className="font-heading text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                  {(metrics.co2OffsetMT / 1000).toFixed(0)}k MT
                </div>
                <div className="text-xs text-white/65 mt-0.5">Fossil CO₂ Displaced Annually</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
