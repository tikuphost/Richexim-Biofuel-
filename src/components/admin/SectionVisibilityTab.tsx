import React, { useState } from 'react';
import { Eye, EyeOff, LayoutGrid, Sliders, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SectionVisibilityConfig } from '../../types';

type SectionKey = keyof SectionVisibilityConfig['sections'];
type ComponentKey = keyof SectionVisibilityConfig['components'];

const SECTION_ITEMS: { key: SectionKey; label: string; where: string; description: string }[] = [
  {
    key: 'heroBanner',
    label: 'Hero Banner',
    where: 'Home Page (Top)',
    description: 'Full-bleed photographic slideshow banner with headlines and call-to-action buttons.'
  },
  {
    key: 'heroMetrics',
    label: 'Export Metrics Strip',
    where: 'Home Page (Below Hero)',
    description: '4-column proof strip showing Destination Ports, Annual Tonnage, ISO Accreditations, and CO₂ Offset.'
  },
  {
    key: 'products',
    label: 'Products',
    where: 'Home Page & Header Nav',
    description: 'Interactive industrial biofuel commodity catalog with technical data sheets and filters.'
  },
  {
    key: 'customBlends',
    label: 'Customized Blends',
    where: 'Home Page',
    description: 'Interactive boiler fuel configurator for FBC, AFBC, CFBC, Stoker, and Rotary Kilns.'
  },
  {
    key: 'quality',
    label: 'Quality & Certifications',
    where: 'Home Page & Footer',
    description: 'ISO, SGS, Bureau Veritas certificates and ASTM proximate testing center.'
  },
  {
    key: 'about',
    label: 'About Us',
    where: 'Header Nav & Dedicated Page',
    description: 'Corporate profile, mission/vision, services, projects, clients, and team members.'
  },
  {
    key: 'blog',
    label: 'Blog',
    where: 'Header Nav & Dedicated Page',
    description: 'Technical industry insights, decarbonization whitepapers, and market updates.'
  },
  {
    key: 'careers',
    label: 'Careers',
    where: 'Header Nav & Dedicated Page',
    description: 'Open job vacancies and online candidate application portal.'
  },
  {
    key: 'faq',
    label: 'FAQ',
    where: 'Header Nav & Dedicated Page',
    description: 'Frequently asked questions covering MOQ, Incoterms, CBAM, and lab testing.'
  },
  {
    key: 'contact',
    label: 'Contact Us',
    where: 'Home Page & Header Button',
    description: 'Direct commercial export inquiry form, headquarters address, and trade desk hours.'
  },
  {
    key: 'liveChat',
    label: 'Live Chat Widget',
    where: 'Floating Bottom-Right Corner',
    description: 'Real-time customer chat popup connected directly to your Dashboard Live Chat inbox.'
  }
];

const COMPONENT_ITEMS: { key: ComponentKey; label: string; where: string; description: string }[] = [
  {
    key: 'socialMediaIcons',
    label: 'Social Media Icons',
    where: 'Header, Contact Us & Footer',
    description: 'Master switch to show or hide all Social Media links across the entire website.'
  },
  {
    key: 'projects',
    label: 'Projects & Case Studies',
    where: 'About Us Page',
    description: 'Featured international biomass supply projects and export dispatch case studies.'
  },
  {
    key: 'services',
    label: 'Services & Engineering',
    where: 'About Us Page',
    description: 'Core supply-chain services such as Custom Boiler Fuel Blending and Port Stuffing.'
  },
  {
    key: 'clients',
    label: 'Global Clients',
    where: 'About Us Page',
    description: 'Industrial buyers and long-term contract counterparties showcase.'
  },
  {
    key: 'teamMembers',
    label: 'Team Members',
    where: 'About Us Page',
    description: 'Executive management and technical laboratory leadership profiles.'
  },
  {
    key: 'rfqButton',
    label: 'Request Quote (RFQ) Buttons',
    where: 'Header, Hero Banner & Footer',
    description: 'Show or hide the Request Quote / RFQ Calculator call-to-action buttons.'
  },
  {
    key: 'whatsappButton',
    label: 'WhatsApp Quick Connect Button',
    where: 'Contact Us Section',
    description: 'Direct WhatsApp Trade Desk button inside the Contact Us card.'
  }
];

export const SectionVisibilityTab: React.FC = () => {
  const { sectionVisibility, toggleSectionVisibility, toggleComponentVisibility } = useApp();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleToggleSection = async (key: SectionKey, label: string) => {
    const nextVal = !sectionVisibility.sections[key];
    await toggleSectionVisibility(key, nextVal);
    setStatusMessage(`"${label}" is now ${nextVal ? 'ENABLED' : 'DISABLED'} on the live website (saved to SQL).`);
    setTimeout(() => setStatusMessage(null), 2600);
  };

  const handleToggleComponent = async (key: ComponentKey, label: string) => {
    const nextVal = !sectionVisibility.components[key];
    await toggleComponentVisibility(key, nextVal);
    setStatusMessage(`"${label}" is now ${nextVal ? 'ENABLED' : 'DISABLED'} on the live website (saved to SQL).`);
    setTimeout(() => setStatusMessage(null), 2600);
  };

  const enabledSectionsCount = Object.values(sectionVisibility.sections).filter(Boolean).length;
  const enabledComponentsCount = Object.values(sectionVisibility.components).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {statusMessage && (
        <div className="p-3.5 rounded-xl bg-[#e8f3e2] border border-[#b9d9b2] text-xs font-semibold text-[#1b4d27] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Website Sections Card */}
      <div className="bg-white rounded-2xl border border-[#e3ede0] shadow-xs overflow-hidden">
        <div className="px-5 py-4 bg-[#f7faf5] border-b border-[#e3ede0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1b4d27] text-[#f5b342] flex items-center justify-center">
              <LayoutGrid className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-heading text-sm font-bold text-[#172e18]">
                Website Sections ({enabledSectionsCount} / {SECTION_ITEMS.length} Enabled)
              </h2>
              <p className="text-[11px] text-gray-500">
                Turn any page or homepage section ON or OFF instantly. Navigation links update automatically.
              </p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-[#eef3ec]">
          {SECTION_ITEMS.map((item) => {
            const isOn = sectionVisibility.sections[item.key];
            return (
              <div
                key={item.key}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#fafcf9] transition"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#172e18]">{item.label}</span>
                    <span className="text-[10px] font-semibold text-[#2a6e3a] bg-[#eef5ea] px-2 py-0.5 rounded-md">
                      {item.where}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleSection(item.key, item.label)}
                  role="switch"
                  aria-checked={isOn}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                    isOn
                      ? 'bg-[#1b4d27] text-white hover:bg-[#2a6e3a]'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  {isOn ? <Eye className="w-3.5 h-3.5 text-[#f5b342]" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{isOn ? 'Enabled' : 'Disabled'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section Components Card */}
      <div className="bg-white rounded-2xl border border-[#e3ede0] shadow-xs overflow-hidden">
        <div className="px-5 py-4 bg-[#f7faf5] border-b border-[#e3ede0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#f5b342] text-[#172e18] flex items-center justify-center">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-heading text-sm font-bold text-[#172e18]">
                Section Components ({enabledComponentsCount} / {COMPONENT_ITEMS.length} Enabled)
              </h2>
              <p className="text-[11px] text-gray-500">
                Show or hide individual blocks like Social Media Icons, Projects, Services, Clients, and Team Members.
              </p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-[#eef3ec]">
          {COMPONENT_ITEMS.map((item) => {
            const isOn = sectionVisibility.components[item.key];
            return (
              <div
                key={item.key}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#fafcf9] transition"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#172e18]">{item.label}</span>
                    <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                      {item.where}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleComponent(item.key, item.label)}
                  role="switch"
                  aria-checked={isOn}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                    isOn
                      ? 'bg-[#1b4d27] text-white hover:bg-[#2a6e3a]'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  {isOn ? <Eye className="w-3.5 h-3.5 text-[#f5b342]" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{isOn ? 'Enabled' : 'Disabled'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
