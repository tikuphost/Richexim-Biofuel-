import React, { useState } from 'react';
import {
  LayoutDashboard,
  Image as ImageIcon,
  Package,
  DollarSign,
  ShieldCheck,
  BookOpen,
  HelpCircle,
  Briefcase,
  Search as SearchIcon,
  FileSpreadsheet,
  MessageCircle,
  Mail,
  HardDrive,
  ExternalLink,
  Globe,
  X,
  Sliders,
  Share2,
  Users
} from 'lucide-react';
import { AdminTabId } from '../AdminDashboard';

export interface AdminSidebarProps {
  activeTab: AdminTabId;
  setActiveTab: (tab: AdminTabId) => void;
  onViewPublicWebsite: (page?: 'home' | 'products' | 'about' | 'blog' | 'careers' | 'faq') => void;
  onBackupDatabase?: () => void;
  isBackingUp?: boolean;
  onCloseMobile?: () => void;
  counts?: {
    quotes: number;
    pendingQuotes: number;
    products: number;
    chatSessions: number;
    waitingChatCount: number;
    inquiries: number;
    jobApplications: number;
    pendingApplications?: number;
    certifications: number;
    articles: number;
    faqs: number;
    socialLinks?: number;
  };
}

export interface NavItemConfig {
  id: AdminTabId;
  title: string;
  helper: string;
  icon: React.ComponentType<{ className?: string }>;
  group: 'Start' | 'Website Sections' | 'Customers & SQL';
  count?: number | null;
  attentionCount?: number;
  attentionTone?: 'amber' | 'red' | 'emerald';
  keywords: string;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  setActiveTab,
  onViewPublicWebsite,
  onCloseMobile,
  counts
}) => {
  const [navSearch, setNavSearch] = useState('');

  const navItems: NavItemConfig[] = [
    {
      id: 'overview',
      title: 'Dashboard',
      helper: 'Summary & quick-edit map',
      icon: LayoutDashboard,
      group: 'Start',
      keywords: 'home overview summary start guide dashboard'
    },
    {
      id: 'visibility',
      title: 'Sections & Visibility',
      helper: 'Enable / disable sections & icons',
      icon: Sliders,
      group: 'Start',
      keywords: 'enable disable toggle hide show section components social icons projects services clients team'
    },
    {
      id: 'hero',
      title: 'Hero Banner & Company Info',
      helper: 'Home banners, metrics & contact',
      icon: ImageIcon,
      group: 'Website Sections',
      keywords: 'banner hero slider text phone email address mission homepage company'
    },
    {
      id: 'aboutContent',
      title: 'About Us (Projects & Team)',
      helper: 'Projects, services, clients, team',
      icon: Users,
      group: 'Website Sections',
      keywords: 'about us projects services clients team members leadership case studies'
    },
    {
      id: 'products',
      title: 'Products',
      helper: 'Add, edit or remove items',
      icon: Package,
      group: 'Website Sections',
      count: counts?.products ?? 0,
      keywords: 'catalog commodities products photos specifications add edit delete'
    },
    {
      id: 'pricing',
      title: 'Prices & Stock',
      helper: 'Quick price & stock updates',
      icon: DollarSign,
      group: 'Website Sections',
      count: counts?.products ?? 0,
      keywords: 'fob rates tariff pricing availability inventory stock'
    },
    {
      id: 'quality',
      title: 'Quality & Certifications',
      helper: 'ISO, ASTM & lab standards',
      icon: ShieldCheck,
      group: 'Website Sections',
      count: counts?.certifications ?? 0,
      keywords: 'iso astm quality standards audit certificates certifications'
    },
    {
      id: 'articles',
      title: 'Blog',
      helper: 'News, guides & reports',
      icon: BookOpen,
      group: 'Website Sections',
      count: counts?.articles ?? 0,
      keywords: 'blog posts news knowledge hub whitepapers insights'
    },
    {
      id: 'faqs',
      title: 'FAQ',
      helper: 'Common buyer questions',
      icon: HelpCircle,
      group: 'Website Sections',
      count: counts?.faqs ?? 0,
      keywords: 'faq questions answers shipping help'
    },
    {
      id: 'careers',
      title: 'Careers',
      helper: 'Vacancies & resumes',
      icon: Briefcase,
      group: 'Website Sections',
      count: counts?.jobApplications ?? 0,
      attentionCount: counts?.pendingApplications ?? 0,
      attentionTone: 'emerald',
      keywords: 'careers jobs hiring applicants resumes'
    },
    {
      id: 'social',
      title: 'Social Media Links',
      helper: 'Header, Footer & Contact icons',
      icon: Share2,
      group: 'Website Sections',
      count: counts?.socialLinks ?? 0,
      keywords: 'social media links icons linkedin whatsapp youtube instagram facebook twitter'
    },
    {
      id: 'seo',
      title: 'SEO & Sharing',
      helper: 'Search titles & link previews',
      icon: Globe,
      group: 'Website Sections',
      keywords: 'seo google metadata open graph social share card title description'
    },
    {
      id: 'quotes',
      title: 'RFQ Quotes',
      helper: 'Price & send quotations',
      icon: FileSpreadsheet,
      group: 'Customers & SQL',
      count: counts?.quotes ?? 0,
      attentionCount: counts?.pendingQuotes ?? 0,
      attentionTone: 'amber',
      keywords: 'rfq quotation proforma invoice pricing buyers'
    },
    {
      id: 'chat',
      title: 'Live Chat',
      helper: 'Reply to website visitors',
      icon: MessageCircle,
      group: 'Customers & SQL',
      count: counts?.chatSessions ?? 0,
      attentionCount: counts?.waitingChatCount ?? 0,
      attentionTone: 'red',
      keywords: 'chat messages support inbox reply visitors'
    },
    {
      id: 'inquiries',
      title: 'Contact Us Messages',
      helper: 'Website contact forms',
      icon: Mail,
      group: 'Customers & SQL',
      count: counts?.inquiries ?? 0,
      keywords: 'leads inquiries emails forms contact us'
    },
    {
      id: 'database',
      title: 'SQL Database & Hostinger',
      helper: 'MySQL export, media & backups',
      icon: HardDrive,
      group: 'Customers & SQL',
      keywords: 'sql mysql hostinger backup snapshot storage database export php'
    }
  ];

  const filteredItems = navItems.filter((item) => {
    if (!navSearch.trim()) return true;
    const q = navSearch.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.helper.toLowerCase().includes(q) ||
      item.keywords.includes(q)
    );
  });

  const groups: Array<'Start' | 'Website Sections' | 'Customers & SQL'> = [
    'Start',
    'Website Sections',
    'Customers & SQL'
  ];

  const handleSelect = (id: AdminTabId) => {
    setActiveTab(id);
    onCloseMobile?.();
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-stone-200/90 select-none">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-stone-200/80 shrink-0">
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="flex items-center gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d27] rounded-lg"
        >
          <div className="w-8 h-8 rounded-lg bg-[#1b4d27] text-[#f5b342] flex items-center justify-center font-heading font-bold text-xs tracking-tight shrink-0">
            RB
          </div>
          <div className="min-w-0">
            <span className="font-heading font-bold text-sm text-stone-900 block leading-tight truncate">
              Richmount Biofuels
            </span>
            <span className="text-[11px] text-stone-500 block leading-tight mt-0.5 truncate">
              Website Manager
            </span>
          </div>
        </button>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick Filter Input */}
      <div className="px-4 pt-4 pb-2 shrink-0">
        <div className="relative">
          <SearchIcon className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            placeholder="Find a section..."
            className="w-full bg-stone-50 hover:bg-stone-100/70 focus:bg-white text-xs text-stone-800 placeholder:text-stone-400 pl-8 pr-7 py-2 rounded-lg border border-stone-200 focus:outline-none focus:border-[#1b4d27] focus:ring-2 focus:ring-[#1b4d27]/15 transition"
          />
          {navSearch && (
            <button
              type="button"
              onClick={() => setNavSearch('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-0.5 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-5" aria-label="Admin sections">
        {groups.map((groupName) => {
          const items = filteredItems.filter((item) => item.group === groupName);
          if (items.length === 0) return null;

          return (
            <div key={groupName}>
              {groupName !== 'Start' && (
                <div className="px-3 mb-1.5 text-[11px] font-semibold text-stone-400 tracking-wide">
                  {groupName}
                </div>
              )}
              <div className="space-y-0.5">
                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  const hasAttention = (item.attentionCount ?? 0) > 0;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left transition-colors duration-150 cursor-pointer group ${
                        isActive
                          ? 'bg-[#1b4d27] text-white'
                          : 'text-stone-700 hover:bg-stone-100 hover:text-stone-950'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-colors ${
                            isActive
                              ? 'text-[#f5c869]'
                              : 'text-stone-400 group-hover:text-[#1b4d27]'
                          }`}
                        />
                        <span className="text-[13px] font-medium truncate whitespace-nowrap">
                          {item.title}
                        </span>
                      </div>

                      <div className="shrink-0 flex items-center gap-1.5 tabular-nums">
                        {hasAttention ? (
                          <span
                            className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-md ${
                              isActive
                                ? 'bg-white/20 text-white'
                                : item.attentionTone === 'red'
                                ? 'bg-red-50 text-red-700'
                                : item.attentionTone === 'amber'
                                ? 'bg-amber-50 text-amber-800'
                                : 'bg-emerald-50 text-emerald-800'
                            }`}
                          >
                            {item.attentionCount} new
                          </span>
                        ) : item.count !== undefined && item.count !== null ? (
                          <span
                            className={`text-xs font-medium ${
                              isActive ? 'text-white/75' : 'text-stone-400'
                            }`}
                          >
                            {item.count}
                          </span>
                        ) : null}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {filteredItems.length === 0 && (
          <div className="px-3 py-8 text-center">
            <p className="text-xs font-medium text-stone-600">No sections match "{navSearch}"</p>
            <button
              type="button"
              onClick={() => setNavSearch('')}
              className="mt-2 text-xs font-semibold text-[#1b4d27] hover:underline cursor-pointer"
            >
              Show all sections
            </button>
          </div>
        )}
      </nav>

      {/* Bottom Live Website Shortcut */}
      <div className="p-3 border-t border-stone-200/80 shrink-0">
        <button
          type="button"
          onClick={() => onViewPublicWebsite('home')}
          className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-800 transition cursor-pointer group"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Globe className="w-4 h-4 text-[#1b4d27] shrink-0" />
            <span className="text-xs font-semibold truncate whitespace-nowrap">
              Open Live Website
            </span>
          </div>
          <ExternalLink className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-700 shrink-0" />
        </button>
      </div>
    </div>
  );
};
