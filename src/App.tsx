import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { HeroShowcase } from './components/HeroShowcase';
import { ProductCatalog } from './components/ProductCatalog';
import { CustomBlendsSection } from './components/CustomBlendsSection';
import { QualityCenter } from './components/QualityCenter';
import { SupportSection } from './components/SupportSection';
import { AdminDashboard } from './components/AdminDashboard';
import { AboutUs } from './components/AboutUs';
import { Blog } from './components/Blog';
import { CareersPage } from './components/CareersPage';
import { FAQPage } from './components/FAQPage';
import { RFQModal } from './components/RFQModal';
import { ProformaInvoiceView } from './components/ProformaInvoiceView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { LiveChatWidget } from './components/LiveChatWidget';
import { Footer } from './components/Footer';

const AppContent: React.FC = () => {
  const {
    adminAuth,
    sectionVisibility,
    currentPage,
    isAdminOpen,
    setIsAdminOpen,
    setCurrentPage
  } = useApp();

  const { sections } = sectionVisibility;

  // Determine if the user is in Admin Management mode
  const isAdminView = Boolean(isAdminOpen || currentPage === 'admin');

  // Dedicated Admin Portal View: Completely isolated from public header, footer, and storefront sections
  if (isAdminView) {
    return (
      <div className="min-h-screen bg-[#edf3ea] text-[#172e18] flex flex-col font-sans">
        {/* Dedicated Admin Portal (Login-Protected via AdminLoginGate) */}
        <AdminDashboard />

        {/* Essential Modals used by Admin (e.g. Proforma generator, product details) */}
        <ProformaInvoiceView />
        <ProductDetailModal />
      </div>
    );
  }

  // Public Corporate Website View
  return (
    <div className="min-h-screen flex flex-col bg-[#f9fbf7] text-[#172e18]">
      {/* Authenticated Administrator Preview Bar */}
      {adminAuth.authenticated && (
        <div className="bg-[#172e18] text-[#edf3ea] px-4 py-2 text-xs flex items-center justify-between border-b border-[#2a4d2c] z-50 sticky top-0 shadow-md">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#f5b342] animate-pulse" />
            <span className="font-bold text-white">Signed in as {adminAuth.user?.displayName || 'Administrator'}</span>
            <span className="hidden sm:inline text-[#a6caa8]">• Previewing live Richmount Biofuels website</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsAdminOpen(true);
              setCurrentPage('admin');
            }}
            className="bg-[#f5b342] hover:bg-[#e2a230] text-[#172e18] px-3.5 py-1 rounded-lg font-bold text-xs flex items-center gap-1.5 cursor-pointer transition shadow-xs"
          >
            <span>Return to Admin Dashboard</span>
          </button>
        </div>
      )}

      {/* Global Public Enterprise Navigation */}
      <Header />

      {/* Main Corporate Presentation & Modules */}
      <main className="flex-1">
        {/* Dedicated Page Views */}
        {currentPage === 'about' && sections.about && <AboutUs />}
        {currentPage === 'blog' && sections.blog && <Blog />}
        {currentPage === 'careers' && sections.careers && <CareersPage />}
        {currentPage === 'faq' && sections.faq && <FAQPage />}

        {/* Home Page View */}
        {(currentPage === 'home' ||
          currentPage === 'products' ||
          currentPage === 'contact' ||
          (currentPage === 'about' && !sections.about) ||
          (currentPage === 'blog' && !sections.blog) ||
          (currentPage === 'careers' && !sections.careers) ||
          (currentPage === 'faq' && !sections.faq)) && (
          <>
            {/* Hero & International Operations Showcase */}
            {sections.heroBanner && <HeroShowcase />}

            {/* Export Commodity Catalog & Faceted Search */}
            {sections.products && <ProductCatalog />}

            {/* Customized Biomass Fuel Formulation & Boiler Configurator */}
            {sections.customBlends && <CustomBlendsSection />}

            {/* Accreditation, ASTM Technical Standards & Logistics */}
            {sections.quality && <QualityCenter />}

            {/* Commercial Inquiries & Trade Desk */}
            {sections.contact && <SupportSection />}
          </>
        )}
      </main>

      {/* Corporate Letterhead & Navigation Footer */}
      <Footer />

      {/* Public Modals & Dialogs */}
      <RFQModal />
      <ProformaInvoiceView />
      <ProductDetailModal />

      {/* Live Commercial Chat Widget (Toggleable from Dashboard) */}
      {sections.liveChat && <LiveChatWidget />}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
