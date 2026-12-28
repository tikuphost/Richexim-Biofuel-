import React from 'react';
import {
  Building2,
  ShieldCheck,
  Globe,
  Leaf,
  Award,
  Factory,
  CheckCircle2,
  ArrowRight,
  Ship,
  Scale,
  Briefcase,
  Wrench,
  MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MEDIA_ASSETS } from '../utils/mediaAssets';
import { ResilientImage } from './ResilientImage';
import {
  DEFAULT_TEAM_MEMBERS,
  DEFAULT_PROJECTS,
  DEFAULT_CLIENTS,
  DEFAULT_SERVICES
} from '../data/defaultData';

export const AboutUs: React.FC = () => {
  const {
    setCurrentPage,
    setActiveModal,
    companyInfo,
    metrics,
    certifications,
    siteContent,
    sectionVisibility
  } = useApp();

  const { components } = sectionVisibility;
  const brandName = companyInfo.companyName || 'Richmount Biofuels';

  const teamMembers =
    Array.isArray(siteContent?.teamMembers) && siteContent.teamMembers.length > 0
      ? siteContent.teamMembers
      : DEFAULT_TEAM_MEMBERS;

  const projects =
    Array.isArray(siteContent?.projects) && siteContent.projects.length > 0
      ? siteContent.projects
      : DEFAULT_PROJECTS;

  const clients =
    Array.isArray(siteContent?.clients) && siteContent.clients.length > 0
      ? siteContent.clients
      : DEFAULT_CLIENTS;

  const services =
    Array.isArray(siteContent?.services) && siteContent.services.length > 0
      ? siteContent.services
      : DEFAULT_SERVICES;

  const milestones = [
    {
      year: '1994',
      title: 'Foundation of Richmount Trade Operations',
      description:
        'Established as an international trading house handling high-grade industrial solid fuels and mineral commodities.'
    },
    {
      year: '2008',
      title: 'Biomass & Renewable Solid Fuels Division',
      description:
        'Launched dedicated biomass briquetting and agro-residue densification plants to service heavy industrial boilers seeking fossil-fuel alternatives.'
    },
    {
      year: '2016',
      title: 'ISO & Global Quality Accreditations',
      description:
        'Secured ISO 9001:2015, ISO 14001:2015, and certified third-party testing partnerships with SGS, Bureau Veritas, and Intertek.'
    },
    {
      year: '2021',
      title: 'Port-Side Hub Infrastructure & Expansion',
      description:
        'Commissioned automated dehumidified warehouses and high-speed container stuffing operations at Nhava Sheva (JNPT) and Cochin International Seaport.'
    },
    {
      year: '2024–Present',
      title: 'Richmount Biofuels Global Decarbonization Hub',
      description: `Supplying over ${(metrics.annualTonnageMT || 650000).toLocaleString()} Metric Tons annually to cement kilns, steel mills, thermal power producers, and chemical complexes in ${metrics.countriesExported || 34} countries.`
    }
  ];

  const handleGoToContact = () => {
    setCurrentPage('home');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <div className="bg-[#f9fbf7] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Hero Banner / Corporate Overview */}
        <div className="relative rounded-3xl overflow-hidden bg-[#102615] text-white p-6 sm:p-10 lg:p-16 shadow-xl border border-[#23482c]">
          <div className="absolute inset-0 z-0">
            <ResilientImage
              src={MEDIA_ASSETS.heroExportPort}
              alt={`${brandName} deep-water maritime export port terminal`}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a1c0f]/95 via-[#102b17]/86 to-[#0c2112]/65" />
          </div>
          <div className="relative z-10 max-w-3xl space-y-4 sm:space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#f5c869]">
              <Building2 className="w-3.5 h-3.5 text-[#f5b342]" />
              <span>About Us · {brandName}</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Leading the Global Transition to Clean Industrial Biomass Solid Fuels
            </h1>

            <p className="text-xs sm:text-base text-white/90 leading-relaxed font-normal">
              <strong>{brandName}</strong> is an international solid biofuel manufacturer, processor, and maritime exporter bridging agro-forestry biomass abundance with energy-intensive industrial powerhouses across Europe, the Middle East, Southeast Asia, and the Americas.
            </p>

            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row gap-3 sm:gap-4 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage('home');
                  setTimeout(() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }), 60);
                }}
                className="bg-[#f5b342] hover:bg-[#e09f2e] text-[#172e18] px-6 py-3 rounded-xl font-bold transition shadow-md flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto text-center"
              >
                <span>Explore Export Commodity Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {components.rfqButton && (
                <button
                  type="button"
                  onClick={() => setActiveModal('rfq')}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto text-center"
                >
                  <Scale className="w-4 h-4 text-[#f5b342]" />
                  <span>Request Commercial Quote</span>
                </button>
              )}
            </div>
          </div>

          {/* Live SQL Metrics */}
          <div className="relative z-10 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 tabular-nums">
            <div>
              <span className="font-heading text-2xl sm:text-4xl font-extrabold text-[#f5b342] block">
                {Math.round((metrics.annualTonnageMT || 650000) / 1000)}K+
              </span>
              <span className="text-[11px] sm:text-xs text-white/80 font-medium">Metric Tons Annual Export</span>
            </div>
            <div>
              <span className="font-heading text-2xl sm:text-4xl font-extrabold text-[#f5b342] block">
                {metrics.countriesExported || 34}+
              </span>
              <span className="text-[11px] sm:text-xs text-white/80 font-medium">Destination Port Markets</span>
            </div>
            <div>
              <span className="font-heading text-2xl sm:text-4xl font-extrabold text-[#f5b342] block">
                {metrics.qualityAccreditations || 12}+
              </span>
              <span className="text-[11px] sm:text-xs text-white/80 font-medium">ISO &amp; Lab Accreditations</span>
            </div>
            <div>
              <span className="font-heading text-2xl sm:text-4xl font-extrabold text-[#f5b342] block">
                {Math.round((metrics.co2OffsetMT || 920000) / 1000)}K MT
              </span>
              <span className="text-[11px] sm:text-xs text-white/80 font-medium">CO₂ Emissions Displaced</span>
            </div>
          </div>
        </div>

        {/* Corporate Mission, Vision, and Value Proposition (Live from SQL companyInfo) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-[#e3ede0] shadow-xs space-y-4 hover:border-[#2a6e3a] transition">
            <div className="w-12 h-12 rounded-2xl bg-[#e8f3e2] text-[#1b4d27] flex items-center justify-center">
              <Leaf className="w-6 h-6 text-[#2a6e3a]" />
            </div>
            <h3 className="font-heading text-xl font-bold text-[#1b4d27]">Our Mission</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {companyInfo.mission ||
                'Supplying heavy industry with certified, high-energy biomass solid fuels that slash carbon intensity and replace fossil coal.'}
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#e3ede0] shadow-xs space-y-4 hover:border-[#2a6e3a] transition">
            <div className="w-12 h-12 rounded-2xl bg-[#e8f3e2] text-[#1b4d27] flex items-center justify-center">
              <Globe className="w-6 h-6 text-[#2a6e3a]" />
            </div>
            <h3 className="font-heading text-xl font-bold text-[#1b4d27]">Global Vision</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {companyInfo.vision ||
                'To be the most reliable and transparent bulk biomass exporter worldwide, guaranteeing consistent calorific value and reliable ocean vessel dispatches.'}
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#e3ede0] shadow-xs space-y-4 hover:border-[#2a6e3a] transition">
            <div className="w-12 h-12 rounded-2xl bg-[#e8f3e2] text-[#1b4d27] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-[#2a6e3a]" />
            </div>
            <h3 className="font-heading text-xl font-bold text-[#1b4d27]">Core Philosophy</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Zero tolerance for moisture or ash deviations. Every export consignment is backed by an independent Certificate of Analysis verified by accredited maritime surveyors prior to Bill of Lading issuance.
            </p>
          </div>
        </div>

        {/* Services Component (Toggleable from Dashboard -> Sections & Visibility) */}
        {components.services && services.length > 0 && (
          <div className="space-y-6">
            <div className="max-w-2xl">
              <span className="text-[11px] uppercase font-bold text-[#2a6e3a] tracking-wider block mb-1">
                Industrial Capabilities
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1b4d27]">
                Our Services &amp; Supply Chain Engineering
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-white p-6 rounded-2xl border border-[#e3ede0] shadow-xs hover:border-[#2a6e3a] transition space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-[#e8f3e2] text-[#1b4d27] flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-[#2a6e3a]" />
                    </div>
                    {srv.highlight && (
                      <span className="text-[10px] font-bold text-[#2a6e3a] bg-[#f0f7eb] px-2.5 py-1 rounded-md border border-[#cbe1c3]">
                        {srv.highlight}
                      </span>
                    )}
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#1b4d27]">{srv.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{srv.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects / Case Studies Component (Toggleable from Dashboard -> Sections & Visibility) */}
        {components.projects && projects.length > 0 && (
          <div className="space-y-6">
            <div className="max-w-2xl">
              <span className="text-[11px] uppercase font-bold text-[#2a6e3a] tracking-wider block mb-1">
                Global Dispatch Portfolio
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1b4d27]">
                Featured Export Projects &amp; Case Studies
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-white rounded-3xl border border-[#e3ede0] shadow-xs overflow-hidden flex flex-col hover:shadow-md transition"
                >
                  <div className="relative h-44 bg-[#132c19]">
                    <ResilientImage
                      src={proj.imageUrl || MEDIA_ASSETS.heroExportPort}
                      alt={proj.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c10]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-white font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#f5b342]" />
                        {proj.clientRegion}
                      </span>
                      <span className="bg-black/55 px-2 py-0.5 rounded-md text-[#f5c869]">
                        {proj.year}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#2a6e3a]">
                        {proj.commodity}
                      </span>
                      <h3 className="font-heading font-bold text-base text-[#1b4d27] mt-0.5">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">{proj.impact}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Clients Component (Toggleable from Dashboard -> Sections & Visibility) */}
        {components.clients && clients.length > 0 && (
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#e3ede0] shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="text-[11px] uppercase font-bold text-[#2a6e3a] tracking-wider block mb-1">
                  Trusted Industrial Buyers
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1b4d27]">
                  Global Clients &amp; Supply Partners
                </h2>
              </div>
              <span className="text-xs text-gray-500">Long-term FOB &amp; CIF contract counterparties</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="p-4 rounded-2xl bg-[#f9fbf7] border border-[#e3ede0] flex items-center gap-3.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#1b4d27] text-[#f5b342] font-heading font-extrabold text-sm flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-[#1b4d27] truncate">{client.name}</h3>
                    <p className="text-[11px] text-gray-600 truncate">{client.sector}</p>
                    <p className="text-[10px] font-semibold text-[#2a6e3a] mt-0.5">{client.region}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Heritage & Timeline */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e3ede0] shadow-xs space-y-8">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase font-bold text-[#2a6e3a] tracking-wider block mb-1">
              Decades of International Trade Excellence
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1b4d27]">
              {brandName} Heritage &amp; Milestone Timeline
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              From raw commodity foundations to an internationally certified renewable bio-energy export enterprise.
            </p>
          </div>

          <div className="relative border-l-2 border-[#2a6e3a]/30 ml-4 sm:ml-6 space-y-8 pl-6 sm:pl-8">
            {milestones.map((m) => (
              <div key={m.year} className="relative group">
                <div className="absolute -left-[31px] sm:-left-[39px] top-0 w-6 h-6 rounded-full bg-white border-4 border-[#2a6e3a] flex items-center justify-center group-hover:scale-110 transition" />
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2">
                    <span className="font-mono text-sm font-extrabold text-[#2a6e3a] bg-[#e8f3e2] px-2.5 py-0.5 rounded-md">
                      {m.year}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900">{m.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Infrastructure & Port Operations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-[#f0f7eb] p-8 sm:p-12 rounded-3xl border border-[#cbe1c3]">
          <div className="space-y-6">
            <span className="text-[11px] uppercase font-bold text-[#2a6e3a] tracking-wider block">
              Logistics Superiority
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1b4d27]">
              Port-Side Consolidation &amp; Automated Stuffing Facilities
            </h2>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              {brandName} maintains strategic multi-acre port consolidation yards immediately adjacent to India’s primary international sea terminals:
            </p>

            <ul className="space-y-3 text-xs sm:text-sm text-gray-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2a6e3a] shrink-0 mt-0.5" />
                <span>
                  <strong>Nhava Sheva (JNPT Mumbai) Gateway:</strong> 85,000 MT dry storage capacity with continuous overhead conveyor stuffing into 20ft &amp; 40ft HC containers.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2a6e3a] shrink-0 mt-0.5" />
                <span>
                  <strong>Cochin Port Deep-Water Facility:</strong> Dedicated to coconut-shell bio-carbon and torrefied briquette export to Middle East and European ports.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2a6e3a] shrink-0 mt-0.5" />
                <span>
                  <strong>In-House Testing Laboratory:</strong> Continuous Bomb Calorimetry, Moisture Analyzers, and CHNS elemental profiling for immediate batch certification.
                </span>
              </li>
            </ul>

            <div className="pt-2 flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-[#cbe1c3] text-xs font-bold text-[#1b4d27]">
                <Ship className="w-4 h-4 text-[#2a6e3a]" />
                <span>Major Shipping Lines: Maersk, MSC, Hapag-Lloyd, CMA CGM</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#cbe1c3] shadow-sm overflow-hidden">
            <div className="relative h-52 w-full bg-[#132c19]">
              <ResilientImage
                src={MEDIA_ASSETS.activatedCarbonLab}
                alt="In-house analytical laboratory and ASTM quality testing equipment"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c10]/85 via-[#0b1c10]/20 to-transparent" />
              <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-2 text-white">
                <Factory className="w-5 h-5 text-[#f5b342] shrink-0" />
                <h3 className="font-heading text-lg font-bold">
                  Production &amp; Densification Quality Thresholds
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="p-3.5 bg-[#f9fbf7] rounded-xl border border-[#e3ede0]">
                <div className="flex justify-between font-bold text-[#1b4d27] mb-1">
                  <span>High-Pressure Piston Press Densification</span>
                  <span>1,200 kg/cm²</span>
                </div>
                <p className="text-gray-600 text-[11px]">
                  Briquettes are hydraulically compacted without chemical binders, ensuring clean non-slagging flue gas.
                </p>
              </div>

              <div className="p-3.5 bg-[#f9fbf7] rounded-xl border border-[#e3ede0]">
                <div className="flex justify-between font-bold text-[#1b4d27] mb-1">
                  <span>Automated Rotary Drum Drying</span>
                  <span>Moisture &lt; 7.5%</span>
                </div>
                <p className="text-gray-600 text-[11px]">
                  Raw agro-biomass undergoes multi-stage thermal conditioning to lock in ultra-low moisture retention during ocean voyage.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Members Component (Live from SQL + Toggleable from Dashboard) */}
        {components.teamMembers && teamMembers.length > 0 && (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[11px] uppercase font-bold text-[#2a6e3a] tracking-wider block mb-1">
                Governance &amp; Accountability
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1b4d27]">
                Team Members &amp; Technical Leadership
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-2">
                Combining decades of bulk commodity maritime trade with cutting-edge combustion and materials engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((leader) => (
                <div
                  key={leader.id}
                  className="bg-white rounded-3xl p-6 border border-[#e3ede0] shadow-xs flex flex-col justify-between hover:shadow-md transition group"
                >
                  <div className="space-y-3">
                    {leader.imageUrl ? (
                      <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#dce7d7]">
                        <ResilientImage
                          src={leader.imageUrl}
                          alt={leader.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-[#1b4d27] text-white flex items-center justify-center font-heading font-extrabold text-xl shadow-xs group-hover:bg-[#2a6e3a] transition">
                        {leader.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .slice(0, 2)}
                      </div>
                    )}
                    <div>
                      <h3 className="font-heading font-bold text-[#1b4d27] text-base">{leader.name}</h3>
                      <p className="text-xs font-semibold text-[#2a6e3a]">{leader.role}</p>
                      <span className="text-[10px] text-gray-400 font-mono block mt-0.5">
                        {leader.expertise}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">{leader.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live SQL Quality & Certifications Grid */}
        {certifications.length > 0 && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e3ede0] shadow-xs space-y-8">
            <div className="max-w-2xl">
              <span className="text-[11px] uppercase font-bold text-[#2a6e3a] tracking-wider block mb-1">
                Certified Assurance
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1b4d27]">
                Quality &amp; Certifications
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-2">
                Our export consignments strictly conform to international maritime, phytosanitary, and combustion testing benchmarks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-5 rounded-2xl bg-[#f9fbf7] border border-[#e3ede0] space-y-2 hover:border-[#2a6e3a] transition"
                >
                  <div className="flex items-center gap-2 text-[#1b4d27]">
                    <Award className="w-5 h-5 text-[#2a6e3a]" />
                    <h3 className="font-bold text-sm">{cert.name}</h3>
                  </div>
                  <span className="text-[11px] text-gray-500 font-semibold block uppercase tracking-wider">
                    {cert.issuer} · {cert.documentNumber || cert.code}
                  </span>
                  <p className="text-xs text-gray-600 leading-relaxed">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Direct CTA Bar */}
        <div className="bg-[#1b4d27] rounded-3xl p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-heading text-xl sm:text-2xl font-bold">
              Ready to Secure High-Grade Biomass Fuel Cargo?
            </h3>
            <p className="text-xs sm:text-sm text-white/80 max-w-xl">
              Connect with the {brandName} International Sales Desk to receive an official proforma quote, schedule container stuffing, or request sample dispatch.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {components.rfqButton && (
              <button
                type="button"
                onClick={() => setActiveModal('rfq')}
                className="bg-[#f5b342] hover:bg-[#e09f2e] text-[#172e18] px-5 py-2.5 rounded-xl font-bold text-xs transition shadow-md cursor-pointer"
              >
                Request Quote
              </button>
            )}
            <button
              type="button"
              onClick={handleGoToContact}
              className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-xl font-semibold text-xs border border-white/20 transition cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
