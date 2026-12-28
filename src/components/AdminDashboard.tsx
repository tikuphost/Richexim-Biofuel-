import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Download,
  CheckCircle2,
  DollarSign,
  FileSpreadsheet,
  Users,
  Search,
  ExternalLink,
  Printer,
  Edit2,
  Bell,
  Globe,
  ChevronDown,
  HardDrive,
  Menu,
  X,
  Mail,
  Phone,
  ArrowRight,
  ChevronRight,
  LogOut,
  KeyRound,
  Database,
  Upload,
  Trash2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RFQQuote } from '../types';
import { SEOMetadataManagement } from './admin/SEOMetadataManagement';
import { LiveChatInbox } from './admin/LiveChatInbox';
import { ProductManagementTab } from './admin/ProductManagementTab';
import { HeroAndSiteContentTab } from './admin/HeroAndSiteContentTab';
import { CertificationsTab } from './admin/CertificationsTab';
import { ArticlesTab } from './admin/ArticlesTab';
import { CareersTab } from './admin/CareersTab';
import { FAQTab } from './admin/FAQTab';
import { AdminSidebar } from './admin/AdminSidebar';
import { AdminOverviewHub } from './admin/AdminOverviewHub';
import { AdminLoginGate } from './admin/AdminLoginGate';
import { SocialMediaTab } from './admin/SocialMediaTab';
import { SectionVisibilityTab } from './admin/SectionVisibilityTab';
import { CompanyPeopleProjectsTab } from './admin/CompanyPeopleProjectsTab';

export type AdminTabId =
  | 'overview'
  | 'visibility'
  | 'social'
  | 'aboutContent'
  | 'quotes'
  | 'products'
  | 'pricing'
  | 'hero'
  | 'quality'
  | 'articles'
  | 'careers'
  | 'applications'
  | 'faqs'
  | 'chat'
  | 'inquiries'
  | 'seo'
  | 'database';

type PublicPageTarget = 'home' | 'products' | 'about' | 'blog' | 'careers' | 'faq';

interface SectionMeta {
  id: AdminTabId;
  group: string;
  title: string;
  helpText: string;
  previewPage: PublicPageTarget;
  previewLabel: string;
}

const SECTION_META: Record<AdminTabId, SectionMeta> = {
  overview: {
    id: 'overview',
    group: 'Start',
    title: 'Dashboard',
    helpText: 'Overview of Richmount Biofuels website sections, pending quotes, and quick-edit shortcuts.',
    previewPage: 'home',
    previewLabel: 'View Live Website'
  },
  visibility: {
    id: 'visibility',
    group: 'Start',
    title: 'Sections & Visibility',
    helpText: 'Enable or disable any website section or component (Social Icons, Projects, Services, Clients, Team Members).',
    previewPage: 'home',
    previewLabel: 'Preview Website'
  },
  hero: {
    id: 'hero',
    group: 'Website Sections',
    title: 'Hero Banner & Company Info',
    helpText: 'Edit homepage banner slides, export numbers, and company contact details shown across Header, Contact Us, and Footer.',
    previewPage: 'home',
    previewLabel: 'Preview Home'
  },
  aboutContent: {
    id: 'aboutContent',
    group: 'Website Sections',
    title: 'About Us (Projects, Clients & Team)',
    helpText: 'Manage Projects, Services, Global Clients, and Team Members shown on the About Us page.',
    previewPage: 'about',
    previewLabel: 'Preview About Us'
  },
  products: {
    id: 'products',
    group: 'Website Sections',
    title: 'Products',
    helpText: 'Add new biofuel products, upload photos to SQL, update technical specifications, or remove old items.',
    previewPage: 'products',
    previewLabel: 'Preview Products'
  },
  pricing: {
    id: 'pricing',
    group: 'Website Sections',
    title: 'Prices & Stock',
    helpText: 'Update base per-ton prices and stock availability across your entire product list.',
    previewPage: 'products',
    previewLabel: 'Preview Products'
  },
  quality: {
    id: 'quality',
    group: 'Website Sections',
    title: 'Quality & Certifications',
    helpText: 'Manage ISO, ASTM, SGS certificates, and validity dates displayed on the website.',
    previewPage: 'about',
    previewLabel: 'Preview Quality'
  },
  articles: {
    id: 'articles',
    group: 'Website Sections',
    title: 'Blog',
    helpText: 'Publish market reports, decarbonization guides, and industry updates to the Blog.',
    previewPage: 'blog',
    previewLabel: 'Preview Blog'
  },
  faqs: {
    id: 'faqs',
    group: 'Website Sections',
    title: 'FAQ',
    helpText: 'Keep answers clear for common customer questions about orders, shipping, and samples.',
    previewPage: 'faq',
    previewLabel: 'Preview FAQ'
  },
  careers: {
    id: 'careers',
    group: 'Website Sections',
    title: 'Careers',
    helpText: 'Post open job vacancies and review resumes submitted through the Careers page.',
    previewPage: 'careers',
    previewLabel: 'Preview Careers'
  },
  applications: {
    id: 'applications',
    group: 'Website Sections',
    title: 'Careers',
    helpText: 'Post open job vacancies and review resumes submitted through the Careers page.',
    previewPage: 'careers',
    previewLabel: 'Preview Careers'
  },
  social: {
    id: 'social',
    group: 'Website Sections',
    title: 'Social Media Links',
    helpText: 'Add, edit, enable, or disable LinkedIn, WhatsApp, YouTube, Instagram, and Facebook icons across the website.',
    previewPage: 'home',
    previewLabel: 'Preview Website'
  },
  seo: {
    id: 'seo',
    group: 'Website Sections',
    title: 'SEO & Sharing',
    helpText: 'Control how each page title, summary, and photo looks on Google, WhatsApp, and LinkedIn.',
    previewPage: 'home',
    previewLabel: 'View Live Website'
  },
  quotes: {
    id: 'quotes',
    group: 'Customers & SQL',
    title: 'RFQ Quotes',
    helpText: 'Review incoming buyer requests, set prices, and send official proforma quotations.',
    previewPage: 'home',
    previewLabel: 'View Live Website'
  },
  chat: {
    id: 'chat',
    group: 'Customers & SQL',
    title: 'Live Chat',
    helpText: 'Answer real-time questions from visitors browsing your website.',
    previewPage: 'home',
    previewLabel: 'View Live Website'
  },
  inquiries: {
    id: 'inquiries',
    group: 'Customers & SQL',
    title: 'Contact Us Messages',
    helpText: 'Read and follow up on inquiries sent through your website Contact Us form.',
    previewPage: 'home',
    previewLabel: 'View Live Website'
  },
  database: {
    id: 'database',
    group: 'Customers & SQL',
    title: 'SQL Database & Hostinger',
    helpText: 'Manage SQL records, stored media images, safety backups, and Hostinger Shared Business MySQL (.sql) export.',
    previewPage: 'home',
    previewLabel: 'View Live Website'
  }
};

export const AdminDashboard: React.FC = () => {
  const {
    quotes,
    products,
    categories,
    inquiries,
    jobApplications,
    chatSessions,
    certifications,
    careers,
    articles,
    faqs,
    socialLinks,
    mediaAssets,
    uploadMediaAsset,
    deleteMediaAsset,
    adminAuth,
    logoutAdmin,
    changeAdminPassword,
    createServerBackup,
    downloadMySqlExport,
    downloadSqliteBackup,
    setIsAdminOpen,
    setCurrentPage,
    updateQuoteStatus,
    priceQuoteByAdmin,
    updateProductPrice,
    updateProductStock,
    formatPrice,
    setSelectedQuoteForView,
    setActiveModal
  } = useApp();

  const [activeTab, setActiveTab] = useState<AdminTabId>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickJumpOpen, setQuickJumpOpen] = useState(false);
  const [quickJumpQuery, setQuickJumpQuery] = useState('');

  // Quotes filters
  const [quoteSearch, setQuoteSearch] = useState('');
  const [quoteStatusFilter, setQuoteStatusFilter] = useState<string>('all');

  // Quick Prices & Stock filters + inline state
  const [priceSearch, setPriceSearch] = useState('');
  const [priceCategoryFilter, setPriceCategoryFilter] = useState('all');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<number>(0);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // Contact messages search
  const [inquirySearch, setInquirySearch] = useState('');

  // Backups, SQL Media & Account modals
  const [backupStatus, setBackupStatus] = useState<string | null>(null);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [isExportingSql, setIsExportingSql] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [showAlertsDropdown, setShowAlertsDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [pwdFeedback, setPwdFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Quote pricing modal state
  const [pricingQuote, setPricingQuote] = useState<RFQQuote | null>(null);
  const [itemPriceInputs, setItemPriceInputs] = useState<{ [key: string]: number }>({});
  const [freightInput, setFreightInput] = useState<number>(0);
  const [insuranceInput, setInsuranceInput] = useState<number>(0);
  const [discountInput, setDiscountInput] = useState<number>(0);

  // Keyboard shortcut Ctrl/Cmd + K for Quick Jump
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickJumpOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setQuickJumpOpen(false);
        setShowAlertsDropdown(false);
        setShowUserDropdown(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const flashSaved = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 3000);
  };

  // Pending action counts
  const pendingQuotes = quotes.filter(
    (q) => q.status === 'Pending Admin Price' || q.status === 'Pending'
  );
  const pendingApplications = jobApplications.filter(
    (a) => a.status === 'Under Review' || a.status === 'New' || !a.status
  );
  const waitingChats = (chatSessions || []).filter(
    (s) => s.status === 'waiting_agent' || s.unreadAdminCount > 0
  );
  const totalAlerts =
    pendingQuotes.length + pendingApplications.length + waitingChats.length;

  const openPricingForQuote = (q: RFQQuote) => {
    setPricingQuote(q);
    const initialPrices: { [key: string]: number } = {};
    q.items.forEach((item) => {
      const prod = products.find((p) => p.id === item.productId);
      initialPrices[item.productId] =
        item.unitPriceUSD > 0 ? item.unitPriceUSD : prod?.basePriceUSD || 145;
    });
    setItemPriceInputs(initialPrices);
    const totalVol = q.items.reduce((s, i) => s + i.volume, 0);
    setFreightInput(q.freightCostUSD || (q.incoterm === 'FOB' ? 0 : 45 * totalVol));
    setInsuranceInput(
      q.insuranceCostUSD || (q.incoterm === 'CIF' ? Math.round(totalVol * 145 * 0.0065) : 0)
    );
    setDiscountInput(q.discountUSD || 0);
  };

  const handleSavePricing = async () => {
    if (!pricingQuote) return;
    const itemPrices = pricingQuote.items.map((item) => ({
      productId: item.productId,
      unitPriceUSD: Number(itemPriceInputs[item.productId]) || 0
    }));
    await priceQuoteByAdmin(
      pricingQuote.id,
      itemPrices,
      freightInput,
      insuranceInput,
      discountInput
    );
    setPricingQuote(null);
    flashSaved(`Price saved and sent for ${pricingQuote.quoteNumber}.`);
  };

  const totalPipelineUSD = quotes.reduce((acc, q) => acc + q.totalUSD, 0);
  const totalTonnageInPipeline = quotes.reduce(
    (acc, q) => acc + q.items.reduce((iAcc, item) => iAcc + item.volume, 0),
    0
  );

  const handleBackupDatabase = async () => {
    setIsBackingUp(true);
    setBackupStatus(null);
    const result = await createServerBackup();
    setIsBackingUp(false);
    if (result.ok) {
      setBackupStatus(result.message);
      flashSaved('Safety backup created successfully.');
    } else {
      setBackupStatus(result.message);
    }
  };

  const handleDownloadMySql = async () => {
    setIsExportingSql(true);
    setBackupStatus(null);
    const ok = await downloadMySqlExport();
    setIsExportingSql(false);
    setBackupStatus(
      ok
        ? 'Hostinger MySQL (.sql) dump downloaded successfully.'
        : 'Could not generate MySQL export right now. Please sign in and try again.'
    );
    if (ok) flashSaved('Hostinger MySQL (.sql) dump downloaded.');
  };

  const handleMediaFileUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadingMedia(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      const uploaded = await uploadMediaAsset({
        name: file.name,
        dataUrl,
        category: 'library'
      });
      setUploadingMedia(false);
      if (uploaded) {
        flashSaved(`Uploaded "${file.name}" into SQL media_assets.`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePasswordChangeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdFeedback(null);
    if (newPwd.length < 8) {
      setPwdFeedback({ ok: false, msg: 'New password must be at least 8 characters.' });
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdFeedback({ ok: false, msg: 'New passwords do not match.' });
      return;
    }
    const res = await changeAdminPassword(currentPwd, newPwd);
    if (res.ok) {
      setPwdFeedback({ ok: true, msg: 'Administrator password updated in SQL.' });
      setCurrentPwd('');
      setNewPwd('');
      setConfirmPwd('');
      setTimeout(() => {
        setShowPasswordModal(false);
        setPwdFeedback(null);
      }, 1400);
    } else {
      setPwdFeedback({ ok: false, msg: res.error || 'Could not update password.' });
    }
  };

  const handleViewPublicWebsite = (page: PublicPageTarget = 'home') => {
    setIsAdminOpen(false);
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const filteredQuotes = quotes.filter((q) => {
    const matchesFilter =
      quoteStatusFilter === 'all' ||
      (quoteStatusFilter === 'pending' &&
        (q.status === 'Pending Admin Price' || q.status === 'Pending')) ||
      (quoteStatusFilter === 'quoted' &&
        (q.status === 'Quoted' || q.status === 'Proforma Issued')) ||
      (quoteStatusFilter === 'accepted' && q.status === 'Accepted');

    if (!matchesFilter) return false;
    if (!quoteSearch.trim()) return true;
    const s = quoteSearch.toLowerCase();
    return (
      (q.quoteNumber || '').toLowerCase().includes(s) ||
      (q.buyerCompany || '').toLowerCase().includes(s) ||
      (q.destinationPort || '').toLowerCase().includes(s) ||
      (q.buyerName || '').toLowerCase().includes(s)
    );
  });

  const filteredPricingProducts = products.filter((p) => {
    const matchesCat = priceCategoryFilter === 'all' || p.category === priceCategoryFilter;
    if (!matchesCat) return false;
    if (!priceSearch.trim()) return true;
    const s = priceSearch.toLowerCase();
    return (
      (p.name || '').toLowerCase().includes(s) ||
      (p.code || '').toLowerCase().includes(s) ||
      (p.category || '').toLowerCase().includes(s)
    );
  });

  const filteredInquiries = inquiries.filter((inq) => {
    if (!inquirySearch.trim()) return true;
    const s = inquirySearch.toLowerCase();
    return (
      (inq.company || '').toLowerCase().includes(s) ||
      (inq.fullName || inq.name || '').toLowerCase().includes(s) ||
      (inq.email || '').toLowerCase().includes(s) ||
      (inq.productInterest || inq.commodity || '').toLowerCase().includes(s) ||
      (inq.message || '').toLowerCase().includes(s)
    );
  });

  const quickJumpActions: Array<{
    id: string;
    label: string;
    hint: string;
    keywords: string;
    run: () => void;
  }> = [
    {
      id: 'jump-overview',
      label: 'Go to Dashboard',
      hint: 'Summary & visual site map',
      keywords: 'home overview dashboard start',
      run: () => setActiveTab('overview')
    },
    {
      id: 'jump-visibility',
      label: 'Sections & Visibility (Enable / Disable)',
      hint: 'Toggle sections, social icons, projects, services, clients, team',
      keywords: 'enable disable toggle hide show visibility section components',
      run: () => setActiveTab('visibility')
    },
    {
      id: 'jump-social',
      label: 'Manage Social Media Links',
      hint: 'LinkedIn, WhatsApp, YouTube, Instagram, Facebook',
      keywords: 'social media links icons linkedin whatsapp youtube instagram',
      run: () => setActiveTab('social')
    },
    {
      id: 'jump-about',
      label: 'About Us (Projects, Services, Clients & Team)',
      hint: 'Manage About Us cards and team photos',
      keywords: 'about projects services clients team members',
      run: () => setActiveTab('aboutContent')
    },
    {
      id: 'jump-hero',
      label: 'Hero Banner & Company Info',
      hint: 'Change slides, photos, company name, phone, email & address',
      keywords: 'banner hero slide phone email address company text homepage',
      run: () => setActiveTab('hero')
    },
    {
      id: 'jump-products',
      label: 'Products (Add, Edit & Photos)',
      hint: 'Full catalog, specs and SQL images',
      keywords: 'product add edit delete catalog photo specification',
      run: () => setActiveTab('products')
    },
    {
      id: 'jump-pricing',
      label: 'Update Product Prices & Stock',
      hint: 'Quick inline price and availability editor',
      keywords: 'price rate tariff stock availability update',
      run: () => setActiveTab('pricing')
    },
    {
      id: 'jump-quotes',
      label: 'Price & Manage Customer Quotes',
      hint: `${pendingQuotes.length} waiting for price`,
      keywords: 'quote rfq invoice proforma customer buyer',
      run: () => setActiveTab('quotes')
    },
    {
      id: 'jump-chat',
      label: 'Reply to Live Chat Messages',
      hint: `${waitingChats.length} unread conversation${waitingChats.length === 1 ? '' : 's'}`,
      keywords: 'chat message inbox visitor reply support',
      run: () => setActiveTab('chat')
    },
    {
      id: 'jump-articles',
      label: 'Write or Edit Blog Articles',
      hint: 'News, guides & reports',
      keywords: 'blog article post news write publish',
      run: () => setActiveTab('articles')
    },
    {
      id: 'jump-quality',
      label: 'Update Quality Certificates',
      hint: 'ISO, ASTM and lab records',
      keywords: 'certificate quality iso lab accreditation',
      run: () => setActiveTab('quality')
    },
    {
      id: 'jump-faqs',
      label: 'Edit Frequently Asked Questions',
      hint: 'Buyer questions & answers',
      keywords: 'faq question answer help shipping',
      run: () => setActiveTab('faqs')
    },
    {
      id: 'jump-careers',
      label: 'Manage Jobs & Job Applicants',
      hint: `${careers.length} open roles · ${jobApplications.length} applicants`,
      keywords: 'job career hiring resume applicant',
      run: () => setActiveTab('careers')
    },
    {
      id: 'jump-seo',
      label: 'Edit Google Search & Social Previews',
      hint: 'Page titles, descriptions & share photos',
      keywords: 'seo google title description share whatsapp linkedin',
      run: () => setActiveTab('seo')
    },
    {
      id: 'jump-inquiries',
      label: 'View Website Contact Messages',
      hint: `${inquiries.length} total messages`,
      keywords: 'contact inquiry lead email form',
      run: () => setActiveTab('inquiries')
    },
    {
      id: 'jump-backup',
      label: 'Save a Safety Backup of Website Data',
      hint: 'Backups & Data',
      keywords: 'backup save copy data export',
      run: () => setActiveTab('database')
    },
    {
      id: 'jump-preview',
      label: 'Open Public Website',
      hint: 'See how visitors view your site right now',
      keywords: 'preview public live website storefront',
      run: () => handleViewPublicWebsite('home')
    }
  ];

  const filteredQuickJump = quickJumpActions.filter((action) => {
    if (!quickJumpQuery.trim()) return true;
    const q = quickJumpQuery.toLowerCase();
    return (
      action.label.toLowerCase().includes(q) ||
      action.hint.toLowerCase().includes(q) ||
      action.keywords.includes(q)
    );
  });

  const currentMeta = SECTION_META[activeTab] || SECTION_META.overview;
  const adminDisplayName = adminAuth.user?.displayName || 'Administrator';
  const adminEmail = adminAuth.user?.username || 'admin@richmountbiofuels.com';

  // Server-Verified Administrator Authentication Gate
  if (!adminAuth.authenticated) {
    return <AdminLoginGate onReturnHome={() => handleViewPublicWebsite('home')} />;
  }

  return (
    <div
      id="admin-portal"
      className="min-h-screen bg-[#f6f7f5] text-stone-900 flex font-sans selection:bg-[#1b4d27] selection:text-white"
    >
      {/* ===================================================================== */}
      {/* DESKTOP FIXED LEFT SIDEBAR                                            */}
      {/* ===================================================================== */}
      <aside className="hidden lg:block w-[264px] shrink-0 sticky top-0 h-screen z-30">
        <AdminSidebar
          activeTab={activeTab === 'applications' ? 'careers' : activeTab}
          setActiveTab={setActiveTab}
          onViewPublicWebsite={handleViewPublicWebsite}
          onBackupDatabase={handleBackupDatabase}
          isBackingUp={isBackingUp}
          counts={{
            quotes: quotes.length,
            pendingQuotes: pendingQuotes.length,
            products: products.length,
            chatSessions: chatSessions.length,
            waitingChatCount: waitingChats.length,
            inquiries: inquiries.length,
            jobApplications: jobApplications.length,
            pendingApplications: pendingApplications.length,
            certifications: certifications?.length || 0,
            articles: articles?.length || 0,
            faqs: faqs?.length || 0,
            socialLinks: socialLinks?.length || 0
          }}
        />
      </aside>

      {/* ===================================================================== */}
      {/* MOBILE SLIDE-OVER SIDEBAR DRAWER                                      */}
      {/* ===================================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-stone-950/40 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full bg-white shadow-xl z-10">
            <AdminSidebar
              activeTab={activeTab === 'applications' ? 'careers' : activeTab}
              setActiveTab={setActiveTab}
              onViewPublicWebsite={handleViewPublicWebsite}
              onBackupDatabase={handleBackupDatabase}
              isBackingUp={isBackingUp}
              onCloseMobile={() => setMobileMenuOpen(false)}
              counts={{
                quotes: quotes.length,
                pendingQuotes: pendingQuotes.length,
                products: products.length,
                chatSessions: chatSessions.length,
                waitingChatCount: waitingChats.length,
                inquiries: inquiries.length,
                jobApplications: jobApplications.length,
                pendingApplications: pendingApplications.length,
                certifications: certifications?.length || 0,
                articles: articles?.length || 0,
                faqs: faqs?.length || 0,
                socialLinks: socialLinks?.length || 0
              }}
            />
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* RIGHT MAIN WORKSPACE COLUMN                                           */}
      {/* ===================================================================== */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Sticky Breadcrumb Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur-xs border-b border-stone-200/90 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-1 rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className="text-stone-500 hover:text-stone-900 font-medium transition cursor-pointer whitespace-nowrap"
              >
                Admin
              </button>
              {activeTab !== 'overview' && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-stone-300 shrink-0" />
                  <span className="text-stone-500 hidden sm:inline whitespace-nowrap">
                    {currentMeta.group}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-stone-300 hidden sm:inline shrink-0" />
                  <span className="font-semibold text-stone-900 truncate">
                    {currentMeta.title}
                  </span>
                </>
              )}
              {activeTab === 'overview' && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-stone-300 shrink-0" />
                  <span className="font-semibold text-stone-900 truncate">Dashboard</span>
                </>
              )}
            </nav>
          </div>

          {/* Right: Quick Jump, Alerts, Preview Website, Account */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Quick Jump Search Trigger */}
            <button
              type="button"
              onClick={() => {
                setQuickJumpQuery('');
                setQuickJumpOpen(true);
              }}
              className="hidden md:flex items-center gap-2.5 bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-500 text-xs px-3 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-stone-400" />
              <span>Quick jump...</span>
              <kbd className="text-[10px] font-mono bg-white border border-stone-200 rounded px-1.5 py-0.5 text-stone-500">
                ⌘K
              </kbd>
            </button>

            {/* Notifications Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowAlertsDropdown(!showAlertsDropdown);
                  setShowUserDropdown(false);
                }}
                className="relative flex items-center justify-center w-9 h-9 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 transition cursor-pointer"
                aria-label="Notifications"
                title={totalAlerts > 0 ? `${totalAlerts} items need attention` : 'No pending alerts'}
              >
                <Bell className="w-4 h-4" />
                {totalAlerts > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-amber-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {totalAlerts}
                  </span>
                )}
              </button>

              {showAlertsDropdown && (
                <div className="absolute right-0 mt-2 w-[calc(100vw-2rem)] sm:w-96 max-w-sm bg-white rounded-xl shadow-xl border border-stone-200 z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between">
                    <span className="font-heading font-bold text-sm text-stone-900">
                      Needs Attention
                    </span>
                    <span className="text-xs text-stone-500 tabular-nums">
                      {totalAlerts} pending
                    </span>
                  </div>

                  {totalAlerts === 0 ? (
                    <div className="p-6 text-center text-xs text-stone-500 space-y-1.5">
                      <CheckCircle2 className="w-7 h-7 text-[#1b4d27] mx-auto" />
                      <p className="font-semibold text-stone-800">You are all caught up</p>
                      <p>No unpriced quotes, unread chats, or new applicants.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-stone-100 max-h-80 overflow-y-auto">
                      {pendingQuotes.slice(0, 3).map((q) => (
                        <div key={q.id} className="p-3.5 hover:bg-stone-50 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-stone-900 truncate">
                              Quote: {q.buyerCompany}
                            </p>
                            <p className="text-[11px] text-stone-500 truncate tabular-nums">
                              {q.quoteNumber} · {q.items.reduce((s, i) => s + i.volume, 0)} MT
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab('quotes');
                              openPricingForQuote(q);
                              setShowAlertsDropdown(false);
                            }}
                            className="shrink-0 text-[11px] font-semibold bg-[#1b4d27] hover:bg-[#153d1f] text-white px-2.5 py-1.5 rounded-md cursor-pointer whitespace-nowrap"
                          >
                            Set Price
                          </button>
                        </div>
                      ))}

                      {waitingChats.slice(0, 3).map((s) => (
                        <div key={s.id} className="p-3.5 hover:bg-stone-50 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-stone-900 truncate">
                              Chat: {s.customerName}
                            </p>
                            <p className="text-[11px] text-stone-500 truncate">
                              {s.lastMessageText || 'Waiting for reply'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab('chat');
                              setShowAlertsDropdown(false);
                            }}
                            className="shrink-0 text-[11px] font-semibold bg-stone-100 hover:bg-stone-200 text-stone-800 px-2.5 py-1.5 rounded-md cursor-pointer whitespace-nowrap"
                          >
                            Reply
                          </button>
                        </div>
                      ))}

                      {pendingApplications.slice(0, 2).map((app) => (
                        <div key={app.id} className="p-3.5 hover:bg-stone-50 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-stone-900 truncate">
                              Applicant: {app.applicantName}
                            </p>
                            <p className="text-[11px] text-stone-500 truncate">
                              {app.jobTitle}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab('careers');
                              setShowAlertsDropdown(false);
                            }}
                            className="shrink-0 text-[11px] font-semibold bg-stone-100 hover:bg-stone-200 text-stone-800 px-2.5 py-1.5 rounded-md cursor-pointer whitespace-nowrap"
                          >
                            Review
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Preview Matching Live Website Page */}
            <button
              type="button"
              onClick={() => handleViewPublicWebsite(currentMeta.previewPage)}
              className="inline-flex items-center gap-1.5 bg-[#1b4d27] hover:bg-[#153d1f] text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{currentMeta.previewLabel}</span>
              <span className="sm:hidden">Website</span>
            </button>

            {/* Authenticated Administrator Account Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowUserDropdown(!showUserDropdown);
                  setShowAlertsDropdown(false);
                }}
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 transition cursor-pointer"
                aria-label="Account menu"
              >
                <div className="w-7 h-7 rounded-md bg-[#1b4d27] text-[#f5b342] flex items-center justify-center font-semibold text-[11px]">
                  {adminDisplayName
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <span className="text-xs font-semibold text-stone-800 hidden xl:inline max-w-[140px] truncate">
                  {adminDisplayName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
              </button>

              {showUserDropdown && (
                <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-xl border border-stone-200 py-1.5 z-50">
                  <div className="px-3.5 py-2.5 border-b border-stone-100">
                    <p className="text-xs font-bold text-stone-900">{adminDisplayName}</p>
                    <p className="text-[11px] text-stone-500 truncate">{adminEmail}</p>
                  </div>

                  <div className="p-1.5 space-y-1">
                    {!adminAuth.envConfigured && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowUserDropdown(false);
                          setShowPasswordModal(true);
                          setPwdFeedback(null);
                        }}
                        className="w-full flex items-center gap-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 px-2.5 py-2 rounded-lg transition cursor-pointer"
                      >
                        <KeyRound className="w-3.5 h-3.5 text-[#1b4d27]" />
                        <span>Change Password</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleViewPublicWebsite('home')}
                      className="w-full flex items-center gap-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 px-2.5 py-2 rounded-lg transition cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-stone-500" />
                      <span>Return to Public Website</span>
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        setShowUserDropdown(false);
                        await logoutAdmin();
                      }}
                      className="w-full flex items-center gap-2 text-xs font-semibold text-red-700 hover:bg-red-50 px-2.5 py-2 rounded-lg transition cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Inline Save Confirmation Toast */}
        {savedNotice && (
          <div className="mx-4 sm:mx-6 lg:mx-8 mt-4 px-4 py-2.5 rounded-lg bg-[#edf6ed] border border-[#c5e0c7] text-[#1b4d27] text-xs font-semibold flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{savedNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setSavedNotice(null)}
              className="text-[#1b4d27]/70 hover:text-[#1b4d27] cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* =================================================================== */}
        {/* MAIN DYNAMIC VIEWPORT                                               */}
        {/* =================================================================== */}
        <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Overview Landing Hub */}
          {activeTab === 'overview' && (
            <AdminOverviewHub
              userName={adminDisplayName}
              onNavigate={setActiveTab}
              onPreviewPage={handleViewPublicWebsite}
              onOpenQuotePricing={openPricingForQuote}
              onBackupDatabase={handleBackupDatabase}
              isBackingUp={isBackingUp}
              stats={{
                totalQuotes: quotes.length,
                pendingQuotesCount: pendingQuotes.length,
                totalPipelineFormatted: formatPrice(totalPipelineUSD),
                totalTonnage: totalTonnageInPipeline,
                totalProducts: products.length,
                totalArticles: articles?.length || 0,
                totalFaqs: faqs?.length || 0,
                totalCerts: certifications?.length || 0,
                totalCareers: careers?.length || 0,
                totalInquiries: inquiries.length,
                waitingChatsCount: waitingChats.length,
                pendingAppsCount: pendingApplications.length
              }}
              pendingQuotes={pendingQuotes}
              waitingChats={waitingChats}
              pendingApplications={pendingApplications}
            />
          )}

          {/* Contextual Plain-English Page Header for All Sub-Modules */}
          {activeTab !== 'overview' && (
            <div className="mb-6 pb-5 border-b border-stone-200/90 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-heading text-2xl font-bold text-stone-900 tracking-tight">
                  {currentMeta.title}
                </h1>
                <p className="text-sm text-stone-600 mt-1 max-w-2xl">
                  {currentMeta.helpText}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className="text-xs font-semibold text-stone-600 hover:text-stone-900 bg-white border border-stone-200 hover:bg-stone-50 px-3 py-2 rounded-lg transition cursor-pointer whitespace-nowrap"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------------- */}
          {/* MODULE: CUSTOMER QUOTES                                           */}
          {/* ----------------------------------------------------------------- */}
          {activeTab === 'quotes' && (
            <div className="bg-white rounded-xl border border-stone-200/90 overflow-hidden">
              {/* Filter Bar */}
              <div className="p-4 sm:p-5 border-b border-stone-200/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search quote number, company, or port..."
                    value={quoteSearch}
                    onChange={(e) => setQuoteSearch(e.target.value)}
                    className="w-full bg-stone-50 focus:bg-white text-xs text-stone-800 pl-9 pr-3 py-2 rounded-lg border border-stone-200 focus:outline-none focus:border-[#1b4d27]"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg overflow-x-auto">
                  {[
                    { id: 'all', label: `All (${quotes.length})` },
                    { id: 'pending', label: `Waiting for Price (${pendingQuotes.length})` },
                    { id: 'quoted', label: 'Sent' },
                    { id: 'accepted', label: 'Accepted' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setQuoteStatusFilter(f.id)}
                      className={`text-xs font-medium px-3 py-1.5 rounded-md transition cursor-pointer whitespace-nowrap ${
                        quoteStatusFilter === f.id
                          ? 'bg-white text-stone-900 shadow-2xs font-semibold'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clean Data Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-stone-50 text-stone-500 border-b border-stone-200/80">
                      <th className="py-3 px-4 font-semibold">Quote #</th>
                      <th className="py-3 px-4 font-semibold">Customer</th>
                      <th className="py-3 px-4 font-semibold">Destination</th>
                      <th className="py-3 px-4 font-semibold">Terms</th>
                      <th className="py-3 px-4 font-semibold text-right">Quantity</th>
                      <th className="py-3 px-4 font-semibold text-right">Total Price</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredQuotes.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-stone-500">
                          <FileSpreadsheet className="w-7 h-7 text-stone-300 mx-auto mb-2" />
                          <p className="font-semibold text-stone-700">No quotes match your filter</p>
                          <p className="text-xs text-stone-400 mt-0.5">
                            Try clearing your search box or switching to "All".
                          </p>
                        </td>
                      </tr>
                    ) : (
                      filteredQuotes.map((q) => {
                        const tonnage = q.items.reduce((acc, i) => acc + i.volume, 0);
                        const needsPrice =
                          q.status === 'Pending Admin Price' || q.status === 'Pending';
                        return (
                          <tr key={q.id} className="hover:bg-stone-50/80 transition">
                            <td className="py-3.5 px-4 font-mono font-semibold text-stone-900 whitespace-nowrap">
                              {q.quoteNumber}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="font-semibold text-stone-900 block">
                                {q.buyerCompany}
                              </span>
                              <span className="text-[11px] text-stone-500">{q.buyerName}</span>
                            </td>
                            <td className="py-3.5 px-4 text-stone-700">{q.destinationPort}</td>
                            <td className="py-3.5 px-4 font-medium text-stone-700">{q.incoterm}</td>
                            <td className="py-3.5 px-4 text-right font-medium text-stone-800 tabular-nums whitespace-nowrap">
                              {tonnage.toLocaleString()} MT
                            </td>
                            <td className="py-3.5 px-4 text-right font-bold text-stone-900 tabular-nums whitespace-nowrap">
                              {q.totalUSD > 0 ? formatPrice(q.totalUSD) : 'Not priced yet'}
                            </td>
                            <td className="py-3.5 px-4">
                              <select
                                value={q.status}
                                onChange={(e) => updateQuoteStatus(q.id, e.target.value as any)}
                                className={`border rounded-md text-xs font-medium px-2.5 py-1 cursor-pointer focus:outline-none focus:border-[#1b4d27] ${
                                  needsPrice
                                    ? 'border-amber-300 bg-amber-50 text-amber-900'
                                    : 'border-stone-200 bg-white text-stone-800'
                                }`}
                              >
                                <option value="Pending Admin Price">Waiting for Price</option>
                                <option value="Quoted">Price Sent</option>
                                <option value="Draft">Draft</option>
                                <option value="Pending Review">Pending Review</option>
                                <option value="Under Review">Under Review</option>
                                <option value="Proforma Issued">Proforma Issued</option>
                                <option value="Accepted">Accepted</option>
                                <option value="Rejected">Declined</option>
                              </select>
                            </td>
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openPricingForQuote(q)}
                                  className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-md transition cursor-pointer ${
                                    needsPrice
                                      ? 'bg-[#1b4d27] hover:bg-[#153d1f] text-white'
                                      : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                                  }`}
                                >
                                  <DollarSign className="w-3.5 h-3.5" />
                                  <span>{q.totalUSD > 0 ? 'Edit Price' : 'Set Price'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedQuoteForView(q);
                                    setActiveModal('proforma-view');
                                  }}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-stone-700 hover:text-stone-950 bg-white border border-stone-200 hover:bg-stone-50 px-2.5 py-1.5 rounded-md cursor-pointer transition"
                                >
                                  <Printer className="w-3.5 h-3.5" />
                                  <span>View PDF</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------------- */}
          {/* MODULE: QUICK PRICES & STOCK SHEET                                */}
          {/* ----------------------------------------------------------------- */}
          {activeTab === 'pricing' && (
            <div className="bg-white rounded-xl border border-stone-200/90 overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-stone-200/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Find a product to update its price..."
                    value={priceSearch}
                    onChange={(e) => setPriceSearch(e.target.value)}
                    className="w-full bg-stone-50 focus:bg-white text-xs text-stone-800 pl-9 pr-3 py-2 rounded-lg border border-stone-200 focus:outline-none focus:border-[#1b4d27]"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={priceCategoryFilter}
                    onChange={(e) => setPriceCategoryFilter(e.target.value)}
                    className="bg-white border border-stone-200 rounded-lg text-xs font-medium text-stone-700 px-3 py-2 focus:outline-none focus:border-[#1b4d27]"
                  >
                    <option value="all">All Categories ({products.length})</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-stone-50 text-stone-500 border-b border-stone-200/80">
                      <th className="py-3 px-4 font-semibold">Product Name</th>
                      <th className="py-3 px-4 font-semibold">Category</th>
                      <th className="py-3 px-4 font-semibold">Price per Ton (USD)</th>
                      <th className="py-3 px-4 font-semibold">Availability</th>
                      <th className="py-3 px-4 font-semibold text-right">Edit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredPricingProducts.map((p) => {
                      const isEditing = editingProductId === p.id;
                      const currentStock =
                        p.stockStatus ||
                        (p.inStock ? 'In Stock' : 'Pre-Order / Advance Allocation');
                      return (
                        <tr key={p.id} className="hover:bg-stone-50/70 transition">
                          <td className="py-3.5 px-4">
                            <span className="font-semibold text-stone-900 block">{p.name}</span>
                            <span className="text-[11px] text-stone-400 font-mono">{p.code}</span>
                          </td>
                          <td className="py-3.5 px-4 text-stone-600">{p.category}</td>
                          <td className="py-3.5 px-4 tabular-nums">
                            {isEditing ? (
                              <div className="inline-flex items-center gap-1.5">
                                <span className="text-stone-500 font-semibold">$</span>
                                <input
                                  type="number"
                                  min="1"
                                  max="20000"
                                  autoFocus
                                  value={tempPrice}
                                  onChange={(e) => setTempPrice(Number(e.target.value))}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      updateProductPrice(p.id, tempPrice);
                                      setEditingProductId(null);
                                      flashSaved(`Updated price for ${p.name} to $${tempPrice}/MT.`);
                                    } else if (e.key === 'Escape') {
                                      setEditingProductId(null);
                                    }
                                  }}
                                  className="w-24 bg-white border border-[#1b4d27] rounded-md px-2.5 py-1 text-xs font-bold text-stone-900 focus:outline-none"
                                />
                                <span className="text-stone-400 text-[11px]">/ MT</span>
                              </div>
                            ) : (
                              <span className="font-bold text-stone-900">
                                ${p.basePriceUSD.toLocaleString()} / MT
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              value={currentStock}
                              onChange={(e) => {
                                updateProductStock(p.id, e.target.value as any);
                                flashSaved(`${p.name} availability updated.`);
                              }}
                              className={`border rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer focus:outline-none focus:border-[#1b4d27] ${
                                currentStock === 'In Stock'
                                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                                  : currentStock === 'Limited Availability'
                                  ? 'border-amber-200 bg-amber-50/70 text-amber-900'
                                  : 'border-stone-200 bg-stone-50 text-stone-700'
                              }`}
                            >
                              <option value="In Stock">In Stock</option>
                              <option value="Limited Availability">Low Stock</option>
                              <option value="Pre-Order / Advance Allocation">Pre-Order</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            {isEditing ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateProductPrice(p.id, tempPrice);
                                    setEditingProductId(null);
                                    flashSaved(`Updated price for ${p.name} to $${tempPrice}/MT.`);
                                  }}
                                  className="bg-[#1b4d27] hover:bg-[#153d1f] text-white text-xs font-semibold px-3 py-1.5 rounded-md transition cursor-pointer"
                                >
                                  Save
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingProductId(null)}
                                  className="bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium px-2.5 py-1.5 rounded-md transition cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingProductId(p.id);
                                  setTempPrice(p.basePriceUSD);
                                }}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b4d27] hover:bg-[#edf6ed] px-3 py-1.5 rounded-md transition cursor-pointer"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                                <span>Change Price</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------------- */}
          {/* DELEGATED CONTENT MODULES                                         */}
          {/* ----------------------------------------------------------------- */}
          {activeTab === 'visibility' && <SectionVisibilityTab />}
          {activeTab === 'social' && <SocialMediaTab />}
          {activeTab === 'aboutContent' && <CompanyPeopleProjectsTab />}
          {activeTab === 'products' && <ProductManagementTab />}
          {activeTab === 'hero' && <HeroAndSiteContentTab />}
          {activeTab === 'quality' && <CertificationsTab />}
          {activeTab === 'articles' && <ArticlesTab />}
          {activeTab === 'faqs' && <FAQTab />}
          {(activeTab === 'careers' || activeTab === 'applications') && <CareersTab />}
          {activeTab === 'chat' && <LiveChatInbox />}
          {activeTab === 'seo' && <SEOMetadataManagement />}

          {/* ----------------------------------------------------------------- */}
          {/* MODULE: CONTACT MESSAGES                                          */}
          {/* ----------------------------------------------------------------- */}
          {activeTab === 'inquiries' && (
            <div className="bg-white rounded-xl border border-stone-200/90 overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search sender, company, or product..."
                    value={inquirySearch}
                    onChange={(e) => setInquirySearch(e.target.value)}
                    className="w-full bg-stone-50 focus:bg-white text-xs text-stone-800 pl-9 pr-3 py-2 rounded-lg border border-stone-200 focus:outline-none focus:border-[#1b4d27]"
                  />
                </div>
                <span className="text-xs text-stone-500 tabular-nums">
                  Showing {filteredInquiries.length} of {inquiries.length} messages
                </span>
              </div>

              {filteredInquiries.length === 0 ? (
                <div className="text-center py-14 px-4 text-stone-500 text-xs">
                  <Users className="w-7 h-7 mx-auto mb-2 text-stone-300" />
                  <p className="font-semibold text-sm text-stone-700">No contact messages yet</p>
                  <p className="text-stone-400 mt-1">
                    When someone fills out the contact form on your website, their message appears here.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-stone-100">
                  {filteredInquiries.map((inq) => (
                    <div key={inq.id} className="p-5 hover:bg-stone-50/50 transition space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h3 className="font-heading text-sm font-bold text-stone-900">
                            {inq.company}
                          </h3>
                          <p className="text-xs text-stone-500">
                            From {inq.fullName || inq.name} ·{' '}
                            <span className="tabular-nums">
                              {new Date(inq.createdAt).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </span>
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={`mailto:${inq.email}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b4d27] bg-[#edf6ed] hover:bg-[#dfeedf] px-3 py-1.5 rounded-md transition"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Email</span>
                          </a>
                          {inq.phone && (
                            <a
                              href={`tel:${inq.phone}`}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 px-3 py-1.5 rounded-md transition"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              <span>{inq.phone}</span>
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="text-xs text-stone-600 flex flex-wrap gap-x-4 gap-y-1">
                        <span>
                          Interested in:{' '}
                          <strong className="text-stone-900">
                            {inq.productInterest || inq.commodity || 'General Export'}
                          </strong>
                        </span>
                        <span>
                          Estimated volume:{' '}
                          <strong className="text-stone-900">
                            {inq.estimatedTonnage || 'Full Container Load (FCL)'}
                          </strong>
                        </span>
                      </div>

                      <p className="text-sm text-stone-700 bg-stone-50 rounded-lg p-3.5 border border-stone-200/70 leading-relaxed">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ----------------------------------------------------------------- */}
          {/* MODULE: SQL DATABASE, MEDIA LIBRARY & HOSTINGER DEPLOYMENT        */}
          {/* ----------------------------------------------------------------- */}
          {activeTab === 'database' && (
            <div className="space-y-6">
              {/* SQL Record Summary */}
              <div className="bg-white rounded-xl border border-stone-200/90 p-6 space-y-5">
                <div>
                  <h2 className="font-heading text-base font-bold text-stone-900">
                    All Website Data Managed in SQL
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Every section, image, social link, visibility switch, product, quote, and message is stored in SQL tables and syncs live to your website.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 pt-1">
                  {[
                    { label: 'Products', value: products.length },
                    { label: 'Quotes', value: quotes.length },
                    { label: 'Articles', value: articles.length },
                    { label: 'FAQs', value: faqs.length },
                    { label: 'Certificates', value: certifications.length },
                    { label: 'Social Links', value: socialLinks.length },
                    { label: 'SQL Images', value: mediaAssets.length },
                    { label: 'Messages', value: inquiries.length }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="p-3.5 rounded-lg bg-stone-50 border border-stone-200/80"
                    >
                      <div className="text-[11px] text-stone-500">{item.label}</div>
                      <div className="font-heading text-xl font-bold text-stone-900 mt-1 tabular-nums">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hostinger Shared Business MySQL Export + SQLite Backups */}
              <div className="bg-white rounded-xl border border-stone-200/90 p-6 space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1b4d27] bg-[#e8f3e2] px-2.5 py-0.5 rounded-md">
                      <Database className="w-3.5 h-3.5" />
                      <span>Hostinger Shared Business Plan Ready (PHP 8 + MySQL/MariaDB)</span>
                    </div>
                    <h3 className="font-heading text-base font-bold text-stone-900 pt-1">
                      Export SQL Database &amp; Backups
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Download a ready-to-import MySQL (.sql) file for Hostinger phpMyAdmin, create a server snapshot, or download the raw SQLite file.
                    </p>
                    {backupStatus && (
                      <p className="text-xs font-semibold text-[#1b4d27] pt-1">{backupStatus}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleDownloadMySql}
                      disabled={isExportingSql}
                      className="inline-flex items-center justify-center gap-2 bg-[#1b4d27] hover:bg-[#153d1f] disabled:opacity-60 text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-4 h-4 text-[#f5b342]" />
                      <span>{isExportingSql ? 'Generating .sql...' : 'Download Hostinger MySQL (.sql)'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleBackupDatabase}
                      disabled={isBackingUp}
                      className="inline-flex items-center justify-center gap-2 bg-stone-100 hover:bg-stone-200 disabled:opacity-60 text-stone-800 font-semibold text-xs px-4 py-2.5 rounded-lg transition cursor-pointer whitespace-nowrap"
                    >
                      <HardDrive className="w-4 h-4" />
                      <span>{isBackingUp ? 'Saving...' : 'Create Server Backup'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => downloadSqliteBackup()}
                      className="inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-50 border border-stone-200 text-stone-700 font-semibold text-xs px-4 py-2.5 rounded-lg transition cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download .sqlite</span>
                    </button>
                  </div>
                </div>

                {/* Concise 4-Step Hostinger Shared Business Guide */}
                <div className="p-4 rounded-xl bg-[#f7faf5] border border-[#dce7d7] text-xs space-y-2">
                  <p className="font-bold text-[#1b4d27]">Hostinger Shared Business Deployment Checklist:</p>
                  <ol className="list-decimal list-inside space-y-1 text-stone-700 leading-relaxed">
                    <li>Build the project (<code className="bg-white px-1.5 py-0.5 rounded border border-stone-200">npm run build</code>) and upload the contents of <code className="bg-white px-1.5 py-0.5 rounded border border-stone-200">dist/</code> (including <code className="bg-white px-1.5 py-0.5 rounded border border-stone-200">.htaccess</code> and <code className="bg-white px-1.5 py-0.5 rounded border border-stone-200">api/</code>) into Hostinger <code className="bg-white px-1.5 py-0.5 rounded border border-stone-200">public_html/</code>.</li>
                    <li>In Hostinger hPanel, create a MySQL database and import the downloaded <strong>Hostinger MySQL (.sql)</strong> file (or <code className="bg-white px-1.5 py-0.5 rounded border border-stone-200">api/schema.sql</code>) via phpMyAdmin.</li>
                    <li>Copy <code className="bg-white px-1.5 py-0.5 rounded border border-stone-200">api/config.example.php</code> to <code className="bg-white px-1.5 py-0.5 rounded border border-stone-200">api/config.php</code> and enter your Hostinger MySQL host, database name, username, and password.</li>
                    <li>Open your domain, click <strong>Admin Login</strong>, and complete the one-time Administrator account setup (saved securely in MySQL).</li>
                  </ol>
                </div>
              </div>

              {/* SQL Media Assets Manager */}
              <div className="bg-white rounded-xl border border-stone-200/90 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-base font-bold text-stone-900">
                      SQL Image &amp; Media Library ({mediaAssets.length})
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Upload images directly into the SQL <code className="text-[11px]">media_assets</code> table so all website visuals stay portable inside your SQL database.
                    </p>
                  </div>
                  <label className="inline-flex items-center justify-center gap-2 bg-[#e8f3e2] hover:bg-[#d8ebd0] text-[#1b4d27] font-bold text-xs px-4 py-2.5 rounded-lg border border-[#b9d9b2] cursor-pointer shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>{uploadingMedia ? 'Uploading to SQL...' : 'Upload Image to SQL'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleMediaFileUpload(e.target.files?.[0])}
                    />
                  </label>
                </div>

                {mediaAssets.length === 0 ? (
                  <p className="text-xs text-stone-500 py-6 text-center">
                    No images stored in SQL yet. Upload an image above to store it in the database.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {mediaAssets.map((asset) => (
                      <div
                        key={asset.id}
                        className="rounded-xl border border-stone-200 overflow-hidden bg-stone-50 flex flex-col"
                      >
                        <div className="h-24 w-full bg-stone-200 overflow-hidden">
                          <img
                            src={asset.url}
                            alt={asset.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-2 flex items-center justify-between gap-1 bg-white">
                          <span className="text-[10px] font-semibold text-stone-700 truncate" title={asset.name}>
                            {asset.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteMediaAsset(asset.id)}
                            className="p-1 rounded text-stone-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                            title="Delete from SQL"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ===================================================================== */}
      {/* CHANGE ADMIN PASSWORD MODAL                                           */}
      {/* ===================================================================== */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-stone-200 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#1b4d27]" />
                <h4 className="font-heading text-base font-bold text-stone-900">
                  Change Administrator Password
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowPasswordModal(false)}
                className="p-1 rounded-lg text-stone-400 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handlePasswordChangeSubmit} className="p-5 space-y-3.5 text-xs">
              {pwdFeedback && (
                <div
                  className={`p-3 rounded-lg font-semibold ${
                    pwdFeedback.ok
                      ? 'bg-[#e8f3e2] text-[#1b4d27] border border-[#b9d9b2]'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {pwdFeedback.msg}
                </div>
              )}
              <div>
                <label className="block font-bold text-stone-700 mb-1">Current Password</label>
                <input
                  type="password"
                  required
                  value={currentPwd}
                  onChange={(e) => setCurrentPwd(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">New Password (min 8 chars)</label>
                <input
                  type="password"
                  required
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={confirmPwd}
                  onChange={(e) => setConfirmPwd(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#1b4d27] hover:bg-[#153d1f] text-white font-semibold cursor-pointer"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* QUOTE PRICING MODAL (CLEAN, STEP-BY-STEP)                             */}
      {/* ===================================================================== */}
      {pricingQuote && (
        <div className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-stone-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <div>
                <span className="text-xs text-stone-500 block">Set Quote Price</span>
                <h4 className="font-heading text-lg font-bold text-stone-900">
                  {pricingQuote.quoteNumber} · {pricingQuote.buyerCompany}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setPricingQuote(null)}
                className="p-1.5 rounded-lg text-stone-400 hover:bg-stone-100 hover:text-stone-800 cursor-pointer"
                aria-label="Close pricing window"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 max-h-[72vh] overflow-y-auto space-y-5 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-stone-50 p-4 rounded-xl border border-stone-200/80">
                <div>
                  <span className="text-stone-400 block">Customer</span>
                  <span className="font-semibold text-stone-900">{pricingQuote.buyerCompany}</span>
                </div>
                <div>
                  <span className="text-stone-400 block">Destination Port</span>
                  <span className="font-semibold text-stone-900">{pricingQuote.destinationPort}</span>
                </div>
                <div>
                  <span className="text-stone-400 block">Shipping Terms</span>
                  <span className="font-semibold text-[#1b4d27]">{pricingQuote.incoterm}</span>
                </div>
                <div>
                  <span className="text-stone-400 block">Total Quantity</span>
                  <span className="font-semibold text-stone-900 tabular-nums">
                    {pricingQuote.items.reduce((s, i) => s + i.volume, 0)} MT
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <h5 className="font-semibold text-stone-800">1. Product Prices (USD per Metric Ton)</h5>
                {pricingQuote.items.map((item) => {
                  const unitPrice = itemPriceInputs[item.productId] ?? 0;
                  const lineTotal = Math.round(item.volume * unitPrice);
                  return (
                    <div
                      key={item.productId}
                      className="p-3.5 rounded-xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <span className="font-semibold text-stone-900 block">{item.productName}</span>
                        <span className="text-stone-500 tabular-nums">
                          {item.volume} {item.unit} · {item.selectedPackaging}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <label className="text-stone-500">USD / MT:</label>
                          <input
                            type="number"
                            min="1"
                            max="20000"
                            value={unitPrice}
                            onChange={(e) =>
                              setItemPriceInputs((prev) => ({
                                ...prev,
                                [item.productId]: Math.max(0, Number(e.target.value))
                              }))
                            }
                            className="w-24 px-2.5 py-1.5 bg-white border border-stone-300 focus:border-[#1b4d27] rounded-lg text-xs font-bold text-stone-900 tabular-nums focus:outline-none"
                          />
                        </div>
                        <div className="text-right min-w-[84px] tabular-nums">
                          <span className="text-stone-400 text-[11px] block">Line total</span>
                          <span className="font-bold text-stone-900">{formatPrice(lineTotal)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <h5 className="font-semibold text-stone-800">2. Shipping, Insurance &amp; Discount</h5>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-stone-600 mb-1">Ocean Freight ($)</label>
                    <input
                      type="number"
                      min="0"
                      value={freightInput}
                      onChange={(e) => setFreightInput(Math.max(0, Number(e.target.value)))}
                      className="w-full bg-white border border-stone-300 focus:border-[#1b4d27] rounded-lg px-3 py-2 text-xs font-semibold tabular-nums focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-600 mb-1">Marine Insurance ($)</label>
                    <input
                      type="number"
                      min="0"
                      value={insuranceInput}
                      onChange={(e) => setInsuranceInput(Math.max(0, Number(e.target.value)))}
                      className="w-full bg-white border border-stone-300 focus:border-[#1b4d27] rounded-lg px-3 py-2 text-xs font-semibold tabular-nums focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-600 mb-1">Discount ($)</label>
                    <input
                      type="number"
                      min="0"
                      value={discountInput}
                      onChange={(e) => setDiscountInput(Math.max(0, Number(e.target.value)))}
                      className="w-full bg-white border border-stone-300 focus:border-[#1b4d27] rounded-lg px-3 py-2 text-xs font-semibold text-red-700 tabular-nums focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {(() => {
                const subtotal = pricingQuote.items.reduce((sum, item) => {
                  const price = itemPriceInputs[item.productId] ?? 0;
                  return sum + item.volume * price;
                }, 0);
                const inspection = pricingQuote.inspectionFeeUSD || 350;
                const calculatedTotal =
                  subtotal + freightInput + insuranceInput + inspection - discountInput;
                return (
                  <div className="bg-[#1b4d27] text-white p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 tabular-nums">
                    <div>
                      <span className="text-xs text-white/75 block">
                        Final Quote Total ({pricingQuote.incoterm})
                      </span>
                      <span className="font-heading text-2xl font-bold">
                        {formatPrice(calculatedTotal)}
                      </span>
                    </div>
                    <span className="text-xs text-white/80">
                      Products: {formatPrice(subtotal)} · Inspection: {formatPrice(inspection)}
                    </span>
                  </div>
                );
              })()}
            </div>

            <div className="px-6 py-4 bg-stone-50 border-t border-stone-200 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPricingQuote(null)}
                className="px-4 py-2 rounded-lg text-stone-700 hover:bg-stone-200/70 text-xs font-semibold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSavePricing}
                className="px-5 py-2 rounded-lg bg-[#1b4d27] hover:bg-[#153d1f] text-white text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Save &amp; Send Quote Price</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* QUICK JUMP COMMAND PALETTE (⌘K)                                       */}
      {/* ===================================================================== */}
      {quickJumpOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/45 backdrop-blur-[1px] flex items-start justify-center pt-[12vh] p-4">
          <div
            className="fixed inset-0"
            onClick={() => setQuickJumpOpen(false)}
          />
          <div className="relative bg-white rounded-2xl max-w-lg w-full border border-stone-200 shadow-2xl overflow-hidden z-10">
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-stone-200">
              <Search className="w-4 h-4 text-stone-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={quickJumpQuery}
                onChange={(e) => setQuickJumpQuery(e.target.value)}
                placeholder="What would you like to edit or open? (e.g. banner, price, FAQ)"
                className="w-full text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setQuickJumpOpen(false)}
                className="text-xs text-stone-400 hover:text-stone-700 px-1.5 py-0.5 border border-stone-200 rounded cursor-pointer"
              >
                Esc
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-stone-100">
              {filteredQuickJump.length === 0 ? (
                <div className="py-8 text-center text-xs text-stone-500">
                  No shortcuts match "{quickJumpQuery}"
                </div>
              ) : (
                filteredQuickJump.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => {
                      action.run();
                      setQuickJumpOpen(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-stone-50 flex items-center justify-between gap-3 transition cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-stone-900 group-hover:text-[#1b4d27] truncate">
                        {action.label}
                      </div>
                      <div className="text-xs text-stone-500 truncate">{action.hint}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-[#1b4d27] shrink-0" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
