import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  MessageCircle,
  Briefcase,
  Package,
  DollarSign,
  Image as ImageIcon,
  ShieldCheck,
  BookOpen,
  HelpCircle,
  Globe,
  HardDrive,
  Plus,
  Sliders,
  Share2,
  Users
} from 'lucide-react';
import { AdminTabId } from '../AdminDashboard';
import { RFQQuote, JobApplication, ChatSession } from '../../types';
import { MEDIA_ASSETS } from '../../utils/mediaAssets';
import { ResilientImage } from '../ResilientImage';

interface AdminOverviewHubProps {
  userName: string;
  onNavigate: (tab: AdminTabId) => void;
  onPreviewPage: (page: 'home' | 'products' | 'about' | 'blog' | 'careers' | 'faq') => void;
  onOpenQuotePricing: (quote: RFQQuote) => void;
  onBackupDatabase: () => void;
  isBackingUp: boolean;
  stats: {
    totalQuotes: number;
    pendingQuotesCount: number;
    totalPipelineFormatted: string;
    totalTonnage: number;
    totalProducts: number;
    totalArticles: number;
    totalFaqs: number;
    totalCerts: number;
    totalCareers: number;
    totalInquiries: number;
    waitingChatsCount: number;
    pendingAppsCount: number;
  };
  pendingQuotes: RFQQuote[];
  waitingChats: ChatSession[];
  pendingApplications: JobApplication[];
}

export const AdminOverviewHub: React.FC<AdminOverviewHubProps> = ({
  userName,
  onNavigate,
  onPreviewPage,
  onOpenQuotePricing,
  onBackupDatabase,
  isBackingUp,
  stats,
  pendingQuotes,
  waitingChats,
  pendingApplications
}) => {
  const totalTasks =
    stats.pendingQuotesCount + stats.waitingChatsCount + stats.pendingAppsCount;

  const websiteSections: Array<{
    id: AdminTabId;
    title: string;
    where: string;
    description: string;
    countLabel: string;
    previewPage: 'home' | 'products' | 'about' | 'blog' | 'careers' | 'faq';
    image?: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'visibility',
      title: 'Sections & Visibility',
      where: 'Entire Website',
      description: 'Enable or disable any section or component (Social Icons, Projects, Services, Clients, Team).',
      countLabel: 'Instant SQL toggle switches',
      previewPage: 'home',
      icon: Sliders
    },
    {
      id: 'hero',
      title: 'Hero Banner & Company Info',
      where: 'Home Page, Header & Footer',
      description: 'Change banner slides, photos, company name, export numbers, phone, email, and address.',
      countLabel: 'Banner slides & company info',
      previewPage: 'home',
      image: MEDIA_ASSETS.heroExportPort,
      icon: ImageIcon
    },
    {
      id: 'aboutContent',
      title: 'About Us (Projects, Clients & Team)',
      where: 'About Us Page',
      description: 'Add or edit Projects, Services, Global Clients, and Team Members with photos.',
      countLabel: 'Synced to About Us',
      previewPage: 'about',
      icon: Users
    },
    {
      id: 'products',
      title: 'Products',
      where: 'Products Section',
      description: 'Add new products, upload photos to SQL, update specs, or remove old listings.',
      countLabel: `${stats.totalProducts} products live`,
      previewPage: 'products',
      image: MEDIA_ASSETS.woodPelletsBriquettes,
      icon: Package
    },
    {
      id: 'pricing',
      title: 'Prices & Stock',
      where: 'Products & Request Quote',
      description: 'Quickly adjust per-ton prices and switch stock between In Stock, Low Stock, or Pre-Order.',
      countLabel: `${stats.totalProducts} price rows`,
      previewPage: 'products',
      image: MEDIA_ASSETS.coconutCharcoal,
      icon: DollarSign
    },
    {
      id: 'social',
      title: 'Social Media Links',
      where: 'Header, Contact Us & Footer',
      description: 'Add, edit, or hide LinkedIn, WhatsApp, YouTube, Instagram, and Facebook icons.',
      countLabel: 'Stored in SQL social_links',
      previewPage: 'home',
      icon: Share2
    },
    {
      id: 'quality',
      title: 'Quality & Certifications',
      where: 'Quality & About Us',
      description: 'Keep your ISO, ASTM, and lab inspection certificates accurate and up to date.',
      countLabel: `${stats.totalCerts} active certificates`,
      previewPage: 'about',
      image: MEDIA_ASSETS.activatedCarbonLab,
      icon: ShieldCheck
    },
    {
      id: 'articles',
      title: 'Blog',
      where: 'Blog Page',
      description: 'Write market updates, edit existing stories, and publish helpful articles for buyers.',
      countLabel: `${stats.totalArticles} published articles`,
      previewPage: 'blog',
      image: MEDIA_ASSETS.agroBiomassHusks,
      icon: BookOpen
    },
    {
      id: 'faqs',
      title: 'FAQ',
      where: 'FAQ Page',
      description: 'Add clear answers to common shipping, packaging, and order questions.',
      countLabel: `${stats.totalFaqs} answers listed`,
      previewPage: 'faq',
      icon: HelpCircle
    },
    {
      id: 'careers',
      title: 'Careers',
      where: 'Careers Page',
      description: 'Post open roles and review resumes submitted by job applicants.',
      countLabel: `${stats.totalCareers} open roles`,
      previewPage: 'careers',
      icon: Briefcase
    },
    {
      id: 'seo',
      title: 'SEO & Sharing',
      where: 'All Website Pages',
      description: 'Customize how your website title, description, and image appear on Google and WhatsApp.',
      countLabel: '6 pages configured',
      previewPage: 'home',
      icon: Globe
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Row + Quick Primary Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-stone-500">
            Welcome back, {userName}
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight mt-1">
            Website &amp; Orders Overview
          </h1>
          <p className="text-sm text-stone-600 mt-1 max-w-2xl">
            Pick any part of your website below to update text, photos, or prices. Everything you save updates the live website right away.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-2 bg-[#1b4d27] hover:bg-[#153d1f] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Add or Edit Products</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-stone-800 border border-stone-200 text-xs font-semibold px-4 py-2.5 rounded-lg transition cursor-pointer whitespace-nowrap"
          >
            <ImageIcon className="w-4 h-4 text-[#1b4d27]" />
            <span>Edit Homepage</span>
          </button>
        </div>
      </div>

      {/* 4 Clean Key Business Numbers (Flat single-elevation strip with dividers) */}
      <div className="bg-white rounded-xl border border-stone-200/90 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-stone-200/80 overflow-hidden">
        <button
          type="button"
          onClick={() => onNavigate('quotes')}
          className="p-5 text-left hover:bg-stone-50/70 transition cursor-pointer group"
        >
          <div className="text-xs font-medium text-stone-500">Customer Quotes</div>
          <div className="mt-2 flex items-baseline gap-2 tabular-nums">
            <span className="font-heading text-2xl font-bold text-stone-900">
              {stats.totalQuotes}
            </span>
            {stats.pendingQuotesCount > 0 ? (
              <span className="text-xs font-semibold text-amber-700">
                {stats.pendingQuotesCount} waiting for price
              </span>
            ) : (
              <span className="text-xs text-stone-500">All priced</span>
            )}
          </div>
          <div className="mt-2 text-xs font-medium text-[#1b4d27] inline-flex items-center gap-1 group-hover:underline">
            <span>Manage quotes</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('quotes')}
          className="p-5 text-left hover:bg-stone-50/70 transition cursor-pointer group"
        >
          <div className="text-xs font-medium text-stone-500">Quoted Order Value</div>
          <div className="mt-2 font-heading text-2xl font-bold text-stone-900 tabular-nums">
            {stats.totalPipelineFormatted}
          </div>
          <div className="mt-2 text-xs text-stone-500 tabular-nums">
            {stats.totalTonnage.toLocaleString()} MT total requested
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('products')}
          className="p-5 text-left hover:bg-stone-50/70 transition cursor-pointer group"
        >
          <div className="text-xs font-medium text-stone-500">Products on Website</div>
          <div className="mt-2 font-heading text-2xl font-bold text-stone-900 tabular-nums">
            {stats.totalProducts}
          </div>
          <div className="mt-2 text-xs font-medium text-[#1b4d27] inline-flex items-center gap-1 group-hover:underline">
            <span>Update catalog</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate(stats.waitingChatsCount > 0 ? 'chat' : 'inquiries')}
          className="p-5 text-left hover:bg-stone-50/70 transition cursor-pointer group"
        >
          <div className="text-xs font-medium text-stone-500">Customer Messages</div>
          <div className="mt-2 flex items-baseline gap-2 tabular-nums">
            <span className="font-heading text-2xl font-bold text-stone-900">
              {stats.waitingChatsCount + stats.totalInquiries}
            </span>
            {stats.waitingChatsCount > 0 && (
              <span className="text-xs font-semibold text-red-700">
                {stats.waitingChatsCount} unread chat{stats.waitingChatsCount > 1 ? 's' : ''}
              </span>
            )}
          </div>
          <div className="mt-2 text-xs font-medium text-[#1b4d27] inline-flex items-center gap-1 group-hover:underline">
            <span>Open messages</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>
      </div>

      {/* Section 1: Things That Need Your Attention */}
      <div className="bg-white rounded-xl border border-stone-200/90 overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-200/80 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-base font-bold text-stone-900">
              Needs Your Attention
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Customer requests, live chats, and job applications waiting for a response.
            </p>
          </div>
          <span className="text-xs font-semibold text-stone-600 tabular-nums">
            {totalTasks === 0 ? 'All caught up' : `${totalTasks} pending`}
          </span>
        </div>

        {totalTasks === 0 ? (
          <div className="px-5 py-8 flex items-center gap-3 text-sm text-stone-600">
            <CheckCircle2 className="w-5 h-5 text-[#1b4d27] shrink-0" />
            <span>You are all caught up — there are no unpriced quotes, unread chats, or unreviewed applications right now.</span>
          </div>
        ) : (
          <div className="divide-y divide-stone-100">
            {pendingQuotes.slice(0, 3).map((q) => (
              <div
                key={q.id}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/70 transition"
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <FileSpreadsheet className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-900 truncate">
                      Quote request from {q.buyerCompany}
                    </div>
                    <div className="text-xs text-stone-500 flex flex-wrap items-center gap-1.5 tabular-nums">
                      <span>{q.quoteNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.destinationPort}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.items.reduce((s, i) => s + i.volume, 0)} MT</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('quotes');
                    onOpenQuotePricing(q);
                  }}
                  className="self-start sm:self-center shrink-0 bg-[#1b4d27] hover:bg-[#153d1f] text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition cursor-pointer whitespace-nowrap"
                >
                  Set Price &amp; Send
                </button>
              </div>
            ))}

            {waitingChats.slice(0, 2).map((session) => (
              <div
                key={session.id}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/70 transition"
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-red-50 text-red-700 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-900 truncate">
                      Live chat from {session.customerName}
                      {session.customerCompany ? ` (${session.customerCompany})` : ''}
                    </div>
                    <div className="text-xs text-stone-500 truncate">
                      {session.lastMessageText || 'Waiting for a reply from your team'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('chat')}
                  className="self-start sm:self-center shrink-0 bg-white hover:bg-stone-50 text-stone-800 border border-stone-200 text-xs font-semibold px-3.5 py-2 rounded-lg transition cursor-pointer whitespace-nowrap"
                >
                  Reply in Chat
                </button>
              </div>
            ))}

            {pendingApplications.slice(0, 2).map((app) => (
              <div
                key={app.id}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/70 transition"
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#1b4d27] flex items-center justify-center shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-900 truncate">
                      Job application from {app.applicantName}
                    </div>
                    <div className="text-xs text-stone-500 truncate">
                      Applied for {app.jobTitle} · {app.experienceYears} yrs experience
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('careers')}
                  className="self-start sm:self-center shrink-0 bg-white hover:bg-stone-50 text-stone-800 border border-stone-200 text-xs font-semibold px-3.5 py-2 rounded-lg transition cursor-pointer whitespace-nowrap"
                >
                  Review Resume
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 2: Visual "Edit Your Website" Directory */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-heading text-lg font-bold text-stone-900">
              Edit Your Website
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Choose the section of your website you want to update — no coding needed.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onPreviewPage('home')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b4d27] hover:underline cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <span>Open full public website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Visual Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {websiteSections.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.id}
                className="bg-white rounded-xl border border-stone-200/90 overflow-hidden flex flex-col justify-between hover:border-[#1b4d27]/40 transition-colors"
              >
                <div>
                  {sec.image ? (
                    <div className="relative h-32 w-full bg-stone-100 overflow-hidden">
                      <ResilientImage
                        src={sec.image}
                        alt={sec.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                      <span className="absolute bottom-2.5 left-3.5 text-[11px] font-medium text-white/95">
                        {sec.where}
                      </span>
                    </div>
                  ) : (
                    <div className="px-4 pt-4 pb-1 flex items-center justify-between">
                      <div className="w-9 h-9 rounded-lg bg-stone-100 text-[#1b4d27] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-medium text-stone-500">
                        {sec.where}
                      </span>
                    </div>
                  )}

                  <div className="p-4">
                    <h3 className="font-heading text-sm font-bold text-stone-900">
                      {sec.title}
                    </h3>
                    <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                      {sec.description}
                    </p>
                    <p className="text-[11px] text-stone-400 mt-2.5 tabular-nums">
                      {sec.countLabel}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-stone-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(sec.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b4d27] hover:text-[#143a1d] cursor-pointer whitespace-nowrap"
                  >
                    <span>Edit Section</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onPreviewPage(sec.previewPage)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-stone-900 cursor-pointer whitespace-nowrap"
                    title={`Preview ${sec.where} on the public website`}
                  >
                    <span>Preview</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 3: Helpful Editing Guide & Safety Backup Bar */}
      <div className="bg-white rounded-xl border border-stone-200/90 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-heading text-sm font-bold text-stone-900">
            Automatic Saving &amp; Safety Backups
          </h3>
          <p className="text-xs text-stone-600 max-w-2xl leading-relaxed">
            Every update you make to products, prices, banners, or articles is saved automatically and shown to visitors immediately. Before making large changes, you can save a 1-click safety backup copy.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBackupDatabase}
            disabled={isBackingUp}
            className="inline-flex items-center gap-2 bg-stone-50 hover:bg-stone-100 text-stone-800 border border-stone-200 text-xs font-semibold px-4 py-2.5 rounded-lg transition cursor-pointer whitespace-nowrap disabled:opacity-60"
          >
            <HardDrive className="w-4 h-4 text-[#1b4d27]" />
            <span>{isBackingUp ? 'Saving Backup...' : 'Save Safety Backup'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
