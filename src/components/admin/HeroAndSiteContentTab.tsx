import React, { useState, useEffect } from 'react';
import {
  Layers,
  Sparkles,
  TrendingUp,
  Globe2,
  Building2,
  Phone,
  Mail,
  CheckCircle2,
  Plus,
  Trash2,
  Edit2,
  Save,
  Flame,
  Award,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SiteHeroSlide } from '../../types';
import { CURATED_PORTAL_MEDIA, PUBLIC_IMAGE_PATHS, resolveHeroSlideImage } from '../../utils/mediaAssets';

interface NormalizedSlide extends SiteHeroSlide {
  id: string;
}

const ensureSlideIds = (slides: SiteHeroSlide[]): NormalizedSlide[] => {
  return slides.map((s, idx) => ({
    ...s,
    id: s.id || `slide-${idx + 1}-${idx}`
  }));
};

export const HeroAndSiteContentTab: React.FC = () => {
  const { siteContent, updateSiteContent, metrics } = useApp();

  // Metrics local state
  const [metricsForm, setMetricsForm] = useState({
    countriesExported: siteContent?.metrics?.countriesExported ?? metrics.countriesExported ?? 24,
    annualTonnageMT: siteContent?.metrics?.annualTonnageMT ?? metrics.annualTonnageMT ?? 145000,
    qualityAccreditations: siteContent?.metrics?.qualityAccreditations ?? metrics.qualityAccreditations ?? 8,
    co2OffsetMT: siteContent?.metrics?.co2OffsetMT ?? metrics.co2OffsetMT ?? 185000,
    totalOrdersCompleted: siteContent?.metrics?.totalOrdersCompleted ?? metrics.totalOrdersCompleted ?? 480
  });

  // Company profile local state
  const [companyForm, setCompanyForm] = useState({
    name: siteContent?.companyInfo?.name || 'Richmount Exim Group',
    tagline: siteContent?.companyInfo?.tagline || 'Leading Exporters & Manufacturers of Clean Industrial Biofuels',
    foundingYear: siteContent?.companyInfo?.foundingYear || 2012,
    headquarters: siteContent?.companyInfo?.headquarters || 'Trade Tower, Nariman Point, Mumbai 400021, India',
    phone: siteContent?.companyInfo?.phone || '+91 22 6890 4500',
    email: siteContent?.companyInfo?.email || 'exports@richmountexim.com',
    whatsapp: siteContent?.companyInfo?.whatsapp || '+91 98200 45112',
    mission: siteContent?.companyInfo?.mission || 'Decarbonizing industrial thermal utility boilers across Europe, Japan, and Southeast Asia through sustainably harvested agricultural biomass.'
  });

  // Hero Slides local state
  const defaultSlides: NormalizedSlide[] = [
    {
      id: 'slide-1',
      chapterLabel: 'Global Biomass Export',
      badge: 'ISO 9001 & 14001 Certified · Direct Port Dispatch',
      title: 'Industrial Biomass & Clean Bio-Fuels for Global Industry',
      sub: 'Direct manufacturers, processors, and maritime exporters of laboratory-audited solid biofuels engineered to replace thermal coal.',
      highlight: '4,200–8,000 kcal/kg verified calorific density · Zero sulfur emissions · FCL & chartered breakbulk dispatch from JNPT & Cochin.',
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
      highlight: 'Calibrated for FBC, AFBC, CFBC, Stoker & Rotary Kilns · Ash fusion temperature > 1,280°C prevents slagging & downtime.',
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
      highlight: '25,000 MT/yr foundry chips for automotive iron castings · Iodine 1,150+ mg/g PAC & GAC for water, sugar & vapor purification.',
      ctaText: 'Inspect Lab Standards',
      secondaryText: 'Request Bulk Sample',
      imageUrl: PUBLIC_IMAGE_PATHS.coconutCharcoal
    }
  ];

  const [heroSlides, setHeroSlides] = useState<NormalizedSlide[]>(() => {
    const raw = siteContent?.heroSlides && siteContent.heroSlides.length > 0 ? siteContent.heroSlides : defaultSlides;
    return ensureSlideIds(raw);
  });

  // Keep slides synchronized when siteContent loads asynchronously
  useEffect(() => {
    if (siteContent?.heroSlides && siteContent.heroSlides.length > 0) {
      setHeroSlides(ensureSlideIds(siteContent.heroSlides));
    }
  }, [siteContent?.heroSlides]);

  // Keep metrics & company info synchronized when siteContent loads asynchronously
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
        name: siteContent.companyInfo.name || 'Richmount Exim Group',
        tagline: siteContent.companyInfo.tagline || 'Leading Exporters & Manufacturers of Clean Industrial Biofuels',
        foundingYear: siteContent.companyInfo.foundingYear || 2012,
        headquarters: siteContent.companyInfo.headquarters || 'Trade Tower, Nariman Point, Mumbai 400021, India',
        phone: siteContent.companyInfo.phone || '+91 22 6890 4500',
        email: siteContent.companyInfo.email || 'exports@richmountexim.com',
        whatsapp: siteContent.companyInfo.whatsapp || '+91 98200 45112',
        mission: siteContent.companyInfo.mission || 'Decarbonizing industrial thermal utility boilers across Europe, Japan, and Southeast Asia through sustainably harvested agricultural biomass.'
      });
    }
  }, [siteContent?.metrics, siteContent?.companyInfo]);

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const handleUpdateSlide = (id: string, field: keyof SiteHeroSlide, value: string) => {
    setHeroSlides((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const handleAddSlide = () => {
    const newSlide: NormalizedSlide = {
      id: `slide-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      badge: 'Sustainable Commodity Operations',
      title: 'New Biofuel Export Formulation',
      sub: 'Reliable cross-border maritime supply chain from prime Indian agricultural belts.',
      highlight: 'High-density certified energy pellets with ASTM/SGS lab assay certification.',
      ctaText: 'Request Export Quote',
      secondaryText: 'Download Specs'
    };
    setHeroSlides((prev) => [...prev, newSlide]);
  };

  const handleDeleteSlide = (id: string) => {
    if (heroSlides.length <= 1) return;
    setHeroSlides((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSaveAll = async () => {
    setIsSaving(true);
    setSaveMessage(null);

    await updateSiteContent({
      metrics: metricsForm,
      companyInfo: companyForm,
      heroSlides: heroSlides
    });

    setIsSaving(false);
    setSaveMessage('All site content, hero carousel slides, and export metrics successfully updated!');
    setTimeout(() => setSaveMessage(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-5 border border-[#e3ede0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-extrabold text-lg text-[#172e18] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#2a6e3a]" />
            Site Content, Hero Carousel &amp; Corporate Identity
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Modify public storefront banners, live counters, mission statements, and corporate addresses.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveAll}
          disabled={isSaving}
          className="bg-[#1b4d27] hover:bg-[#2a6e3a] disabled:opacity-50 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2 shadow-xs shrink-0"
        >
          <Save className="w-4 h-4 text-[#f5b342]" />
          <span>{isSaving ? 'Saving Changes...' : 'Publish Content Updates'}</span>
        </button>
      </div>

      {saveMessage && (
        <div className="bg-emerald-50 border border-emerald-300 text-[#1b4d27] px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{saveMessage}</span>
        </div>
      )}

      {/* 1. Live International Export Telemetry Counters */}
      <div className="bg-white rounded-2xl p-5 border border-[#e3ede0] shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
          <TrendingUp className="w-4 h-4 text-[#2a6e3a]" />
          <h4 className="font-heading font-bold text-sm text-gray-900">
            Live Global Export Telemetry (Homepage Ticker Counters)
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="bg-[#f9fbf7] p-3 rounded-xl border border-gray-200">
            <label className="block text-[11px] font-bold text-gray-600 mb-1">Destination Countries</label>
            <input
              type="number"
              value={metricsForm.countriesExported}
              onChange={(e) => setMetricsForm({ ...metricsForm, countriesExported: parseInt(e.target.value) || 0 })}
              className="w-full text-sm font-extrabold text-[#1b4d27] bg-white px-2.5 py-1.5 rounded-lg border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
            />
          </div>

          <div className="bg-[#f9fbf7] p-3 rounded-xl border border-gray-200">
            <label className="block text-[11px] font-bold text-gray-600 mb-1">Annual Tonnage (MT)</label>
            <input
              type="number"
              value={metricsForm.annualTonnageMT}
              onChange={(e) => setMetricsForm({ ...metricsForm, annualTonnageMT: parseInt(e.target.value) || 0 })}
              className="w-full text-sm font-extrabold text-[#1b4d27] bg-white px-2.5 py-1.5 rounded-lg border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
            />
          </div>

          <div className="bg-[#f9fbf7] p-3 rounded-xl border border-gray-200">
            <label className="block text-[11px] font-bold text-gray-600 mb-1">Quality Accreditations</label>
            <input
              type="number"
              value={metricsForm.qualityAccreditations}
              onChange={(e) => setMetricsForm({ ...metricsForm, qualityAccreditations: parseInt(e.target.value) || 0 })}
              className="w-full text-sm font-extrabold text-[#1b4d27] bg-white px-2.5 py-1.5 rounded-lg border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
            />
          </div>

          <div className="bg-[#f9fbf7] p-3 rounded-xl border border-gray-200">
            <label className="block text-[11px] font-bold text-gray-600 mb-1">CO2 Offset (MT)</label>
            <input
              type="number"
              value={metricsForm.co2OffsetMT}
              onChange={(e) => setMetricsForm({ ...metricsForm, co2OffsetMT: parseInt(e.target.value) || 0 })}
              className="w-full text-sm font-extrabold text-[#1b4d27] bg-white px-2.5 py-1.5 rounded-lg border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
            />
          </div>

          <div className="bg-[#f9fbf7] p-3 rounded-xl border border-gray-200">
            <label className="block text-[11px] font-bold text-gray-600 mb-1">Total Orders Executed</label>
            <input
              type="number"
              value={metricsForm.totalOrdersCompleted}
              onChange={(e) => setMetricsForm({ ...metricsForm, totalOrdersCompleted: parseInt(e.target.value) || 0 })}
              className="w-full text-sm font-extrabold text-[#1b4d27] bg-white px-2.5 py-1.5 rounded-lg border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
            />
          </div>
        </div>
      </div>

      {/* 2. Hero Showcase Carousel Slides Editor */}
      <div className="bg-white rounded-2xl p-5 border border-[#e3ede0] shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#f5b342]" />
            <h4 className="font-heading font-bold text-sm text-gray-900">
              Hero Showcase Slides ({heroSlides.length})
            </h4>
          </div>
          <button
            type="button"
            onClick={handleAddSlide}
            className="text-xs bg-[#edf5e8] hover:bg-[#dcecd5] text-[#1b4d27] font-bold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Slide</span>
          </button>
        </div>

        <div className="space-y-4">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id || `hero-slide-${index}`}
              className="p-4 bg-[#fbfdf9] rounded-2xl border border-gray-200 space-y-3 relative group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1b4d27] bg-[#edf5e8] px-2.5 py-0.5 rounded-md">
                  Slide {index + 1}
                </span>
                {heroSlides.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteSlide(slide.id)}
                    className="text-red-500 hover:text-red-700 p-1 rounded transition cursor-pointer"
                    title="Remove slide"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">Badge Headline</label>
                  <input
                    type="text"
                    value={slide.badge}
                    onChange={(e) => handleUpdateSlide(slide.id, 'badge', e.target.value)}
                    className="w-full p-2 bg-white rounded-lg border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">Main Title</label>
                  <input
                    type="text"
                    value={slide.title}
                    onChange={(e) => handleUpdateSlide(slide.id, 'title', e.target.value)}
                    className="w-full p-2 bg-white rounded-lg border border-gray-300 font-bold focus:outline-hidden focus:border-[#2a6e3a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">Subtitle / Proposition</label>
                  <input
                    type="text"
                    value={slide.sub}
                    onChange={(e) => handleUpdateSlide(slide.id, 'sub', e.target.value)}
                    className="w-full p-2 bg-white rounded-lg border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">Highlight Keyword Box</label>
                  <input
                    type="text"
                    value={slide.highlight}
                    onChange={(e) => handleUpdateSlide(slide.id, 'highlight', e.target.value)}
                    className="w-full p-2 bg-white rounded-lg border border-gray-300 text-gray-700 focus:outline-hidden focus:border-[#2a6e3a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">Primary CTA Button</label>
                  <input
                    type="text"
                    value={slide.ctaText}
                    onChange={(e) => handleUpdateSlide(slide.id, 'ctaText', e.target.value)}
                    className="w-full p-2 bg-white rounded-lg border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">Secondary Action Link Text</label>
                  <input
                    type="text"
                    value={slide.secondaryText}
                    onChange={(e) => handleUpdateSlide(slide.id, 'secondaryText', e.target.value)}
                    className="w-full p-2 bg-white rounded-lg border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200/80 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] font-bold text-gray-600">Hero Backdrop Photograph</label>
                  <span className="text-[10px] text-gray-400">16:9 Realistic Industrial Imagery</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <img
                    src={resolveHeroSlideImage(slide, index)}
                    alt={slide.title}
                    className="w-28 h-16 rounded-lg object-cover border border-gray-200 shrink-0"
                  />
                  <div className="flex-1 w-full space-y-2">
                    <input
                      type="text"
                      value={slide.imageUrl || ''}
                      onChange={(e) => handleUpdateSlide(slide.id, 'imageUrl', e.target.value)}
                      placeholder="./images/hero-export-port.jpg"
                      className="w-full p-2 bg-white rounded-lg border border-gray-300 text-xs focus:outline-hidden focus:border-[#2a6e3a]"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {CURATED_PORTAL_MEDIA.map((media) => (
                        <button
                          key={media.id}
                          type="button"
                          onClick={() => handleUpdateSlide(slide.id, 'imageUrl', media.url)}
                          className={`text-[10px] font-semibold px-2 py-1 rounded-md border transition cursor-pointer ${
                            slide.imageUrl === media.url
                              ? 'bg-[#1b4d27] text-white border-[#1b4d27]'
                              : 'bg-white text-gray-600 border-gray-200 hover:border-[#2a6e3a]'
                          }`}
                        >
                          {media.category}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Corporate Information & About Us Profile */}
      <div className="bg-white rounded-2xl p-5 border border-[#e3ede0] shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
          <Building2 className="w-4 h-4 text-[#2a6e3a]" />
          <h4 className="font-heading font-bold text-sm text-gray-900">
            Corporate Profile &amp; Contact Coordinates
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-gray-700 mb-1">Company / Group Name</label>
            <input
              type="text"
              value={companyForm.name}
              onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a] font-bold"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">Corporate Tagline</label>
            <input
              type="text"
              value={companyForm.tagline}
              onChange={(e) => setCompanyForm({ ...companyForm, tagline: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">Official Export Email</label>
            <input
              type="email"
              value={companyForm.email}
              onChange={(e) => setCompanyForm({ ...companyForm, email: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">Desk Telephone</label>
            <input
              type="text"
              value={companyForm.phone}
              onChange={(e) => setCompanyForm({ ...companyForm, phone: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-bold text-gray-700 mb-1">Headquarters Address</label>
            <input
              type="text"
              value={companyForm.headquarters}
              onChange={(e) => setCompanyForm({ ...companyForm, headquarters: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-bold text-gray-700 mb-1">Mission Statement</label>
            <textarea
              rows={3}
              value={companyForm.mission}
              onChange={(e) => setCompanyForm({ ...companyForm, mission: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-gray-300 focus:outline-hidden focus:border-[#2a6e3a]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
