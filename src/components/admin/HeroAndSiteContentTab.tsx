import React, { useState, useEffect } from 'react';
import {
  Image as ImageIcon,
  BarChart3,
  Building2,
  CheckCircle2,
  Plus,
  Trash2,
  Save,
  Check,
  Upload
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SiteHeroSlide } from '../../types';
import {
  CURATED_PORTAL_MEDIA,
  PUBLIC_IMAGE_PATHS,
  resolveHeroSlideImage
} from '../../utils/mediaAssets';

interface NormalizedSlide extends SiteHeroSlide {
  id: string;
}

const ensureSlideIds = (slides: SiteHeroSlide[]): NormalizedSlide[] => {
  return slides.map((s, idx) => ({
    ...s,
    id: s.id || `slide-${idx + 1}-${idx}`
  }));
};

type EditorSection = 'banners' | 'numbers' | 'company';

export const HeroAndSiteContentTab: React.FC = () => {
  const { siteContent, companyInfo, updateSiteContent, metrics, mediaAssets, uploadMediaAsset } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<EditorSection>('banners');
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [metricsForm, setMetricsForm] = useState({
    countriesExported: siteContent?.metrics?.countriesExported ?? metrics.countriesExported ?? 34,
    annualTonnageMT: siteContent?.metrics?.annualTonnageMT ?? metrics.annualTonnageMT ?? 650000,
    qualityAccreditations: siteContent?.metrics?.qualityAccreditations ?? metrics.qualityAccreditations ?? 12,
    co2OffsetMT: siteContent?.metrics?.co2OffsetMT ?? metrics.co2OffsetMT ?? 920000,
    totalOrdersCompleted: siteContent?.metrics?.totalOrdersCompleted ?? metrics.totalOrdersCompleted ?? 480
  });

  const [companyForm, setCompanyForm] = useState({
    companyName: companyInfo.companyName || 'Richmount Biofuels',
    tagline: companyInfo.tagline || 'Green Fuels • Industrial Biomass • Carbon Solutions',
    foundingYear: companyInfo.foundingYear || 2012,
    hqAddress: companyInfo.hqAddress || 'Door No. 14/280, Commercial Port Corridor, Cochin / Mumbai, India',
    phone: companyInfo.phone || '+91 8921517645',
    email: companyInfo.email || 'info@richmountbiofuels.com',
    whatsapp: companyInfo.whatsapp || '+91 8921517645',
    mission:
      companyInfo.mission ||
      'Supplying heavy industry with certified, high-energy biomass solid fuels that slash carbon intensity and replace fossil coal.',
    vision:
      companyInfo.vision ||
      'To be the most reliable and transparent bulk biomass exporter worldwide, guaranteeing consistent calorific value and reliable ocean vessel dispatches.'
  });

  const defaultSlides: NormalizedSlide[] = [
    {
      id: 'slide-1',
      chapterLabel: 'Global Biomass Export',
      badge: 'ISO 9001 & 14001 Certified · Direct Port Dispatch',
      title: 'Industrial Biomass & Clean Bio-Fuels for Global Industry',
      sub: 'Direct manufacturers, processors, and maritime exporters of laboratory-audited solid biofuels engineered to replace thermal coal.',
      highlight:
        '4,200–8,000 kcal/kg verified calorific density · Zero sulfur emissions · FCL & chartered breakbulk dispatch from JNPT & Cochin.',
      ctaText: 'Build Proforma RFQ',
      secondaryText: 'Explore Commodity Catalog',
      imageUrl: PUBLIC_IMAGE_PATHS.heroExportPort
    },
    {
      id: 'slide-2',
      chapterLabel: 'Boiler Fuel Blends',
      badge: 'ASTM D5865 Lab Audited · Anti-Clinker Formulations',
      title: 'Engineered Biomass Fuel Blends Calibrated to Your Boiler',
      sub: 'Stoichiometric multi-source solid fuel formulations matched to your combustion grate, pneumatic feed, and emission ceilings.',
      highlight:
        'Calibrated for FBC, AFBC, CFBC, Stoker & Rotary Kilns · Ash fusion temperature > 1,280°C prevents slagging & downtime.',
      ctaText: 'Formulate Custom Blend',
      secondaryText: 'Inspect Boiler Specs',
      imageUrl: PUBLIC_IMAGE_PATHS.woodPelletsBriquettes
    },
    {
      id: 'slide-3',
      chapterLabel: 'Charcoal & Carbon',
      badge: 'Metallurgical & Filtration Grade · 65,500 MT Annual Capacity',
      title: 'Coconut Shell Charcoal & Steam-Activated Carbon Media',
      sub: 'Smokeless 7,500–8,000 kcal/kg briquettes, foundry recarburizer chips, and high-iodine PAC/GAC adsorption media.',
      highlight:
        '25,000 MT/yr foundry chips for automotive iron castings · Iodine 1,150+ mg/g PAC & GAC for water, sugar & vapor purification.',
      ctaText: 'Inspect Lab Standards',
      secondaryText: 'Request Bulk Sample',
      imageUrl: PUBLIC_IMAGE_PATHS.coconutCharcoal
    }
  ];

  const [heroSlides, setHeroSlides] = useState<NormalizedSlide[]>(() => {
    const raw =
      siteContent?.heroSlides && siteContent.heroSlides.length > 0
        ? siteContent.heroSlides
        : defaultSlides;
    return ensureSlideIds(raw);
  });

  useEffect(() => {
    if (siteContent?.heroSlides && siteContent.heroSlides.length > 0) {
      setHeroSlides(ensureSlideIds(siteContent.heroSlides));
    }
  }, [siteContent?.heroSlides]);

  useEffect(() => {
    if (siteContent?.metrics) {
      setMetricsForm({
        countriesExported: siteContent.metrics.countriesExported ?? 24,
        annualTonnageMT: siteContent.metrics.annualTonnageMT ?? 145000,
        qualityAccreditations: siteContent.metrics.qualityAccreditations ?? 8,
        co2OffsetMT: siteContent.metrics.co2OffsetMT ?? 185000,
        totalOrdersCompleted: siteContent.metrics.totalOrdersCompleted ?? 480
      });
    }
    if (siteContent?.companyInfo) {
      setCompanyForm({
        companyName: siteContent.companyInfo.companyName || siteContent.companyInfo.name || 'Richmount Biofuels',
        tagline:
          siteContent.companyInfo.tagline ||
          'Green Fuels • Industrial Biomass • Carbon Solutions',
        foundingYear: siteContent.companyInfo.foundingYear || 2012,
        hqAddress:
          siteContent.companyInfo.hqAddress ||
          siteContent.companyInfo.headquarters ||
          'Door No. 14/280, Commercial Port Corridor, Cochin / Mumbai, India',
        phone: siteContent.companyInfo.phone || '+91 8921517645',
        email: siteContent.companyInfo.email || 'info@richmountbiofuels.com',
        whatsapp: siteContent.companyInfo.whatsapp || '+91 8921517645',
        mission:
          siteContent.companyInfo.mission ||
          'Supplying heavy industry with certified, high-energy biomass solid fuels that slash carbon intensity and replace fossil coal.',
        vision:
          siteContent.companyInfo.vision ||
          'To be the most reliable and transparent bulk biomass exporter worldwide, guaranteeing consistent calorific value and reliable ocean vessel dispatches.'
      });
    }
  }, [siteContent?.metrics, siteContent?.companyInfo]);

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const safeSlideIndex = Math.min(selectedSlideIndex, Math.max(0, heroSlides.length - 1));
  const activeSlide = heroSlides[safeSlideIndex] || heroSlides[0];

  const handleUpdateSlide = (id: string, field: keyof SiteHeroSlide, value: string) => {
    setHeroSlides((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
    setHasUnsavedChanges(true);
  };

  const handleAddSlide = () => {
    const newSlide: NormalizedSlide = {
      id: `slide-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      chapterLabel: `Banner ${heroSlides.length + 1}`,
      badge: 'Certified Export Supply',
      title: 'New Homepage Headline',
      sub: 'Short supporting summary shown below the main headline.',
      highlight: 'Key benefit or specification highlight line.',
      ctaText: 'Request Quote',
      secondaryText: 'Explore Products',
      imageUrl: PUBLIC_IMAGE_PATHS.heroExportPort
    };
    const nextSlides = [...heroSlides, newSlide];
    setHeroSlides(nextSlides);
    setSelectedSlideIndex(nextSlides.length - 1);
    setHasUnsavedChanges(true);
  };

  const handleDeleteSlide = (id: string) => {
    if (heroSlides.length <= 1) return;
    const nextSlides = heroSlides.filter((s) => s.id !== id);
    setHeroSlides(nextSlides);
    setSelectedSlideIndex((prev) => Math.min(prev, nextSlides.length - 1));
    setHasUnsavedChanges(true);
  };

  const handleUploadBannerImage = async (file: File | undefined) => {
    if (!file || !activeSlide) return;
    setUploadingImage(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      const uploaded = await uploadMediaAsset({
        name: file.name,
        dataUrl,
        category: 'hero-banner'
      });
      setUploadingImage(false);
      if (uploaded?.url) {
        handleUpdateSlide(activeSlide.id, 'imageUrl', uploaded.url);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAll = async () => {
    setIsSaving(true);
    setSaveMessage(null);

    await updateSiteContent({
      metrics: metricsForm,
      companyInfo: {
        ...companyForm,
        name: companyForm.companyName,
        headquarters: companyForm.hqAddress
      },
      heroSlides
    });

    setIsSaving(false);
    setHasUnsavedChanges(false);
    setSaveMessage('Your Hero Banner, Metrics & Company Info are saved in SQL and live across the website.');
    setTimeout(() => setSaveMessage(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Clean Sub-Navigation Tabs + Primary Save Button */}
      <div className="bg-white rounded-xl border border-stone-200/90 p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg overflow-x-auto">
          {[
            { id: 'banners' as const, label: `Homepage Banners (${heroSlides.length})`, icon: ImageIcon },
            { id: 'numbers' as const, label: 'Homepage Numbers', icon: BarChart3 },
            { id: 'company' as const, label: 'Company & Contact Info', icon: Building2 }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-white text-stone-900 shadow-2xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#1b4d27]' : 'text-stone-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {hasUnsavedChanges && (
            <span className="text-xs font-medium text-amber-700 whitespace-nowrap">
              Unsaved edits
            </span>
          )}
          <button
            type="button"
            onClick={handleSaveAll}
            disabled={isSaving}
            className="inline-flex items-center gap-2 bg-[#1b4d27] hover:bg-[#153d1f] disabled:opacity-50 text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition cursor-pointer whitespace-nowrap"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Publishing...' : 'Save & Publish Changes'}</span>
          </button>
        </div>
      </div>

      {saveMessage && (
        <div className="bg-[#edf6ed] border border-[#c5e0c7] text-[#1b4d27] px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{saveMessage}</span>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 1: HOMEPAGE BANNERS WITH LIVE VISUAL PREVIEW                      */}
      {/* ===================================================================== */}
      {activeSubTab === 'banners' && activeSlide && (
        <div className="bg-white rounded-xl border border-stone-200/90 overflow-hidden">
          {/* Slide Selector Strip */}
          <div className="px-5 py-3.5 border-b border-stone-200/80 flex flex-wrap items-center justify-between gap-3 bg-stone-50/70">
            <div className="flex items-center gap-1.5 flex-wrap">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id || idx}
                  type="button"
                  onClick={() => setSelectedSlideIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    safeSlideIndex === idx
                      ? 'bg-[#1b4d27] text-white'
                      : 'bg-white border border-stone-200 text-stone-700 hover:border-stone-300'
                  }`}
                >
                  Slide {idx + 1}: {slide.chapterLabel || `Banner ${idx + 1}`}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAddSlide}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b4d27] bg-white hover:bg-stone-100 border border-stone-200 px-3 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Slide</span>
              </button>

              {heroSlides.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleDeleteSlide(activeSlide.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Slide</span>
                </button>
              )}
            </div>
          </div>

          <div className="p-5 sm:p-6 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Left: Simple Plain-English Form (7 cols) */}
            <div className="xl:col-span-7 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Short Tab Name
                  </label>
                  <input
                    type="text"
                    value={activeSlide.chapterLabel || ''}
                    onChange={(e) =>
                      handleUpdateSlide(activeSlide.id, 'chapterLabel', e.target.value)
                    }
                    placeholder="e.g. Global Export"
                    className="w-full px-3 py-2 bg-white rounded-lg border border-stone-300 text-stone-900 focus:outline-none focus:border-[#1b4d27]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Small Eyebrow Text (Above Headline)
                  </label>
                  <input
                    type="text"
                    value={activeSlide.badge}
                    onChange={(e) => handleUpdateSlide(activeSlide.id, 'badge', e.target.value)}
                    className="w-full px-3 py-2 bg-white rounded-lg border border-stone-300 text-stone-900 focus:outline-none focus:border-[#1b4d27]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  Main Big Headline
                </label>
                <input
                  type="text"
                  value={activeSlide.title}
                  onChange={(e) => handleUpdateSlide(activeSlide.id, 'title', e.target.value)}
                  className="w-full px-3 py-2.5 bg-white rounded-lg border border-stone-300 font-semibold text-sm text-stone-900 focus:outline-none focus:border-[#1b4d27]"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  Description Paragraph
                </label>
                <textarea
                  rows={2}
                  value={activeSlide.sub}
                  onChange={(e) => handleUpdateSlide(activeSlide.id, 'sub', e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-stone-300 text-stone-800 leading-relaxed focus:outline-none focus:border-[#1b4d27]"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  Key Proof / Specification Line
                </label>
                <input
                  type="text"
                  value={activeSlide.highlight}
                  onChange={(e) => handleUpdateSlide(activeSlide.id, 'highlight', e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-stone-300 text-stone-800 focus:outline-none focus:border-[#1b4d27]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Main Button Text
                  </label>
                  <input
                    type="text"
                    value={activeSlide.ctaText}
                    onChange={(e) => handleUpdateSlide(activeSlide.id, 'ctaText', e.target.value)}
                    className="w-full px-3 py-2 bg-white rounded-lg border border-stone-300 text-stone-900 focus:outline-none focus:border-[#1b4d27]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Second Button Text
                  </label>
                  <input
                    type="text"
                    value={activeSlide.secondaryText}
                    onChange={(e) =>
                      handleUpdateSlide(activeSlide.id, 'secondaryText', e.target.value)
                    }
                    className="w-full px-3 py-2 bg-white rounded-lg border border-stone-300 text-stone-900 focus:outline-none focus:border-[#1b4d27]"
                  />
                </div>
              </div>

              {/* Click-to-Choose Photo Picker */}
              <div className="pt-2 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="font-semibold text-stone-700">
                    Choose Background Photo
                  </label>
                  <span className="text-[11px] text-stone-400">
                    Click any photo below to apply instantly
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {CURATED_PORTAL_MEDIA.map((media) => {
                    const isSelected = activeSlide.imageUrl === media.url;
                    return (
                      <button
                        key={media.id}
                        type="button"
                        onClick={() => handleUpdateSlide(activeSlide.id, 'imageUrl', media.url)}
                        className={`relative rounded-lg overflow-hidden border text-left transition cursor-pointer group ${
                          isSelected
                            ? 'border-[#1b4d27] ring-2 ring-[#1b4d27]/25'
                            : 'border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <div className="h-16 w-full bg-stone-100 relative overflow-hidden">
                          <img
                            src={media.previewSrc}
                            alt={media.alt}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            referrerPolicy="no-referrer"
                          />
                          {isSelected && (
                            <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#1b4d27] text-white flex items-center justify-center">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <div className="px-2 py-1.5 bg-white">
                          <span className="text-[11px] font-medium text-stone-800 block truncate">
                            {media.category}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end gap-2">
                  <div className="flex-1">
                    <label className="block text-[11px] text-stone-500 mb-1">
                      Or upload a photo into SQL / paste an image link
                    </label>
                    <input
                      type="text"
                      value={activeSlide.imageUrl || ''}
                      onChange={(e) => handleUpdateSlide(activeSlide.id, 'imageUrl', e.target.value)}
                      placeholder="./images/hero-export-port.jpg"
                      className="w-full px-3 py-1.5 bg-stone-50 focus:bg-white rounded-lg border border-stone-200 text-xs text-stone-700 focus:outline-none focus:border-[#1b4d27]"
                    />
                  </div>
                  <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#e8f3e2] hover:bg-[#d8ebd0] text-[#1b4d27] font-bold text-xs border border-[#b9d9b2] cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload to SQL'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleUploadBannerImage(e.target.files?.[0])}
                    />
                  </label>
                </div>

                {mediaAssets.length > 0 && (
                  <div className="pt-1">
                    <span className="block text-[11px] font-semibold text-stone-600 mb-1.5">
                      SQL Media Library ({mediaAssets.length} stored images)
                    </span>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {mediaAssets.slice(0, 8).map((asset) => (
                        <button
                          key={asset.id}
                          type="button"
                          onClick={() => handleUpdateSlide(activeSlide.id, 'imageUrl', asset.url)}
                          className={`w-16 h-12 rounded-lg overflow-hidden border shrink-0 cursor-pointer ${
                            activeSlide.imageUrl === asset.url
                              ? 'border-[#1b4d27] ring-2 ring-[#1b4d27]/30'
                              : 'border-stone-200 hover:border-stone-400'
                          }`}
                          title={asset.name}
                        >
                          <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Live Visual Banner Preview (5 cols) */}
            <div className="xl:col-span-5 space-y-2.5 xl:sticky xl:top-24">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-stone-800">Live Banner Preview</span>
                <span className="text-stone-400">Updates as you type</span>
              </div>

              <div className="relative rounded-xl overflow-hidden border border-stone-200 bg-[#0d1f12] min-h-[290px] flex flex-col justify-end p-5 text-white">
                <img
                  src={resolveHeroSlideImage(activeSlide, safeSlideIndex)}
                  alt={activeSlide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#08150c]/95 via-[#08150c]/75 to-[#08150c]/30" />

                <div className="relative z-10 space-y-2.5">
                  <p className="text-[11px] font-medium text-[#f5c869]">
                    {activeSlide.badge || 'Certified Export Supply'}
                  </p>
                  <h4 className="font-heading text-lg sm:text-xl font-bold leading-snug text-white">
                    {activeSlide.title || 'Main Homepage Headline'}
                  </h4>
                  <p className="text-xs text-white/80 leading-relaxed line-clamp-3">
                    {activeSlide.sub}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <span className="bg-[#f5b342] text-[#172e18] text-[11px] font-bold px-3 py-1.5 rounded-md">
                      {activeSlide.ctaText || 'Build Quote'}
                    </span>
                    <span className="bg-white/15 border border-white/25 text-white text-[11px] font-semibold px-3 py-1.5 rounded-md">
                      {activeSlide.secondaryText || 'View Catalog'}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-stone-500 leading-relaxed">
                Remember to click <strong>Save &amp; Publish Changes</strong> above when you are happy with your updates.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: HOMEPAGE NUMBERS                                               */}
      {/* ===================================================================== */}
      {activeSubTab === 'numbers' && (
        <div className="bg-white rounded-xl border border-stone-200/90 p-6 space-y-5">
          <div>
            <h3 className="font-heading text-base font-bold text-stone-900">
              Key Company Numbers Shown on the Homepage
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              These figures appear in the proof bar right beneath your main homepage banner.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                key: 'countriesExported' as const,
                label: 'Countries You Export To',
                hint: 'Displayed as e.g. 24+ Countries'
              },
              {
                key: 'annualTonnageMT' as const,
                label: 'Annual Export Volume (Metric Tons)',
                hint: 'Displayed as e.g. 145,000+ MT'
              },
              {
                key: 'qualityAccreditations' as const,
                label: 'Quality Certifications Held',
                hint: 'Displayed as e.g. 8 Certifications'
              },
              {
                key: 'co2OffsetMT' as const,
                label: 'Annual CO₂ Saved (Metric Tons)',
                hint: 'Displayed in environmental impact proof'
              },
              {
                key: 'totalOrdersCompleted' as const,
                label: 'Completed Export Shipments',
                hint: 'Displayed as e.g. 480+ Orders'
              }
            ].map((field) => (
              <div
                key={field.key}
                className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1.5"
              >
                <label className="block text-xs font-semibold text-stone-800">
                  {field.label}
                </label>
                <input
                  type="number"
                  value={metricsForm[field.key]}
                  onChange={(e) => {
                    setMetricsForm({
                      ...metricsForm,
                      [field.key]: parseInt(e.target.value, 10) || 0
                    });
                    setHasUnsavedChanges(true);
                  }}
                  className="w-full text-lg font-bold text-stone-900 bg-white px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:border-[#1b4d27] tabular-nums"
                />
                <span className="block text-[11px] text-stone-500">{field.hint}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: COMPANY & CONTACT INFORMATION                                  */}
      {/* ===================================================================== */}
      {activeSubTab === 'company' && (
        <div className="bg-white rounded-xl border border-stone-200/90 p-6 space-y-5">
          <div>
            <h3 className="font-heading text-base font-bold text-stone-900">
              Company Profile &amp; Contact Information
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Update your business name, phone number, email address, and office location across the website.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-stone-700 mb-1">Company Name</label>
              <input
                type="text"
                value={companyForm.companyName}
                onChange={(e) => {
                  setCompanyForm({ ...companyForm, companyName: e.target.value });
                  setHasUnsavedChanges(true);
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-stone-900 font-semibold focus:outline-none focus:border-[#1b4d27]"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Short Tagline</label>
              <input
                type="text"
                value={companyForm.tagline}
                onChange={(e) => {
                  setCompanyForm({ ...companyForm, tagline: e.target.value });
                  setHasUnsavedChanges(true);
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-stone-900 focus:outline-none focus:border-[#1b4d27]"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Sales / Export Email</label>
              <input
                type="email"
                value={companyForm.email}
                onChange={(e) => {
                  setCompanyForm({ ...companyForm, email: e.target.value });
                  setHasUnsavedChanges(true);
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-stone-900 focus:outline-none focus:border-[#1b4d27]"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Phone Number</label>
              <input
                type="text"
                value={companyForm.phone}
                onChange={(e) => {
                  setCompanyForm({ ...companyForm, phone: e.target.value });
                  setHasUnsavedChanges(true);
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-stone-900 focus:outline-none focus:border-[#1b4d27]"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">WhatsApp Number</label>
              <input
                type="text"
                value={companyForm.whatsapp}
                onChange={(e) => {
                  setCompanyForm({ ...companyForm, whatsapp: e.target.value });
                  setHasUnsavedChanges(true);
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-stone-900 focus:outline-none focus:border-[#1b4d27]"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Year Founded</label>
              <input
                type="number"
                value={companyForm.foundingYear}
                onChange={(e) => {
                  setCompanyForm({
                    ...companyForm,
                    foundingYear: parseInt(e.target.value, 10) || 2012
                  });
                  setHasUnsavedChanges(true);
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-stone-900 tabular-nums focus:outline-none focus:border-[#1b4d27]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-stone-700 mb-1">Office / Headquarters Address</label>
              <input
                type="text"
                value={companyForm.hqAddress}
                onChange={(e) => {
                  setCompanyForm({ ...companyForm, hqAddress: e.target.value });
                  setHasUnsavedChanges(true);
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-stone-900 focus:outline-none focus:border-[#1b4d27]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-stone-700 mb-1">Company Mission Statement</label>
              <textarea
                rows={3}
                value={companyForm.mission}
                onChange={(e) => {
                  setCompanyForm({ ...companyForm, mission: e.target.value });
                  setHasUnsavedChanges(true);
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-stone-900 leading-relaxed focus:outline-none focus:border-[#1b4d27]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-stone-700 mb-1">Global Vision Statement (About Us)</label>
              <textarea
                rows={2}
                value={companyForm.vision}
                onChange={(e) => {
                  setCompanyForm({ ...companyForm, vision: e.target.value });
                  setHasUnsavedChanges(true);
                }}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-stone-900 leading-relaxed focus:outline-none focus:border-[#1b4d27]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
