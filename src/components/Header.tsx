import React, { useState } from 'react';
import {
  Leaf,
  Search,
  FileText,
  Phone,
  Lock,
  Menu,
  X,
  Building2,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppPage } from '../types';
import { SocialLinksBar } from './SocialLinksBar';

export const Header: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    rfqItems,
    setActiveModal,
    adminAuth,
    companyInfo,
    sectionVisibility,
    setIsAdminOpen,
    currentPage,
    setCurrentPage
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { sections, components } = sectionVisibility;
  const brandTitle = (companyInfo.companyName || 'RICHMOUNT BIOFUELS').toUpperCase();
  const brandTagline = companyInfo.tagline || 'Green Fuels • Industrial Biomass • Carbon Solutions';
  const hotline = companyInfo.phone || '+91 8921517645';
  const hotlineHref = `tel:${hotline.replace(/[^\d+]/g, '')}`;

  const navigateTo = (page: AppPage, anchorId?: string) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    if (page === 'home' && anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#e3ede0] shadow-xs">
      {/* Top Utility Bar */}
      <div className="bg-[#1b4d27] text-white text-xs py-1.5 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
          {/* Group Branding */}
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 sm:gap-1.5 font-semibold text-[#f5b342] tracking-wider uppercase text-[10px] sm:text-[11px] shrink-0 truncate max-w-[180px] sm:max-w-none">
              <Building2 className="w-3 sm:w-3.5 h-3 sm:h-3.5 shrink-0" />
              <span>Richmount Biofuels Global Export Division</span>
            </span>
            <span className="hidden md:inline text-white/40">•</span>
            <span className="hidden md:inline text-white/85 text-[11px] truncate">
              ISO 9001 &amp; 14001 Certified Solid Biomass &amp; Bio-Energy Exporters
            </span>
          </div>

          {/* Top Bar Actions */}
          <div className="flex items-center gap-1.5 sm:gap-3 text-xs shrink-0">
            <SocialLinksBar variant="topbar" />

            {sections.contact && (
              <button
                type="button"
                onClick={() => navigateTo('home', 'contact')}
                className="flex items-center gap-1 sm:gap-1.5 bg-[#f5b342] hover:bg-[#e2a230] text-[#172e18] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold transition shadow-xs cursor-pointer select-none"
                title="Contact Commercial Trade Desk"
              >
                <Phone className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-[#172e18]" />
                <span>Contact Us</span>
              </button>
            )}

            <a
              href={hotlineHref}
              className="hidden lg:inline-flex items-center gap-1 text-white/90 hover:text-white transition text-[11px] font-medium"
              title="Direct Export Trade Hotline"
            >
              <span>{hotline}</span>
            </a>

            {/* Login-Protected Admin Dashboard Trigger */}
            <button
              type="button"
              onClick={() => {
                setIsAdminOpen(true);
                setCurrentPage('admin');
              }}
              className="flex items-center gap-1 text-[10px] sm:text-[11px] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full font-bold transition cursor-pointer bg-white/15 hover:bg-white/25 text-white border border-white/20 select-none"
              title={adminAuth.authenticated ? 'Open Admin Dashboard' : 'Sign in to Admin Dashboard'}
            >
              {adminAuth.authenticated ? (
                <ShieldCheck className="w-3 h-3 text-[#f5b342]" />
              ) : (
                <Lock className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-[#f5b342]" />
              )}
              <span className="hidden sm:inline">
                {adminAuth.authenticated ? 'Admin Dashboard' : 'Admin Login'}
              </span>
              <span className="sm:hidden">Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          {/* Brand Identity */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 sm:gap-3 group text-left cursor-pointer shrink min-w-0"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-[#e8f3e2] text-[#1b4d27] flex items-center justify-center shadow-xs group-hover:scale-105 transition shrink-0">
              <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-[#2a6e3a]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-lg sm:text-2xl text-[#1b4d27] tracking-tight leading-none truncate">
                  {brandTitle}
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-[#3e8e50] font-medium tracking-wide truncate mt-0.5">
                {brandTagline}
              </p>
            </div>
          </button>

          {/* Desktop Nav Links (exact labels synchronized with Dashboard sections) */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-semibold text-[#1f2e1c]">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`hover:text-[#2a6e3a] transition py-1 border-b-2 cursor-pointer ${
                currentPage === 'home'
                  ? 'text-[#1b4d27] border-[#f5b342] font-bold'
                  : 'border-transparent text-gray-700'
              }`}
            >
              Home
            </button>
            {sections.about && (
              <button
                type="button"
                onClick={() => navigateTo('about')}
                className={`hover:text-[#2a6e3a] transition py-1 border-b-2 cursor-pointer ${
                  currentPage === 'about'
                    ? 'text-[#1b4d27] border-[#f5b342] font-bold'
                    : 'border-transparent text-gray-700'
                }`}
              >
                About Us
              </button>
            )}
            {sections.products && (
              <button
                type="button"
                onClick={() => navigateTo('home', 'products')}
                className="hover:text-[#2a6e3a] transition py-1 border-b-2 border-transparent hover:border-[#f5b342] text-gray-700 cursor-pointer"
              >
                Products
              </button>
            )}
            {sections.careers && (
              <button
                type="button"
                onClick={() => navigateTo('careers')}
                className={`hover:text-[#2a6e3a] transition py-1 border-b-2 cursor-pointer ${
                  currentPage === 'careers'
                    ? 'text-[#1b4d27] border-[#f5b342] font-bold'
                    : 'border-transparent text-gray-700'
                }`}
              >
                Careers
              </button>
            )}
            {sections.faq && (
              <button
                type="button"
                onClick={() => navigateTo('faq')}
                className={`hover:text-[#2a6e3a] transition py-1 border-b-2 cursor-pointer ${
                  currentPage === 'faq'
                    ? 'text-[#1b4d27] border-[#f5b342] font-bold'
                    : 'border-transparent text-gray-700'
                }`}
              >
                FAQ
              </button>
            )}
            {sections.blog && (
              <button
                type="button"
                onClick={() => navigateTo('blog')}
                className={`hover:text-[#2a6e3a] transition py-1 border-b-2 cursor-pointer ${
                  currentPage === 'blog'
                    ? 'text-[#1b4d27] border-[#f5b342] font-bold'
                    : 'border-transparent text-gray-700'
                }`}
              >
                Blog
              </button>
            )}

            {/* Search */}
            {sections.products && (
              <div className="flex items-center ml-1">
                <div className="relative w-44 xl:w-56 2xl:w-64">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search commodities, specs..."
                    className="w-full bg-[#f4f7ee] text-xs text-[#172e18] placeholder-gray-400 pl-8 pr-7 py-1.5 rounded-xl border border-[#e3ede0] focus:outline-hidden focus:border-[#2a6e3a] focus:bg-white transition"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2" />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1.5 text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
                      aria-label="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            )}
          </nav>

          {/* Actions & RFQ Cart */}
          <div className="flex items-center gap-2.5">
            {components.rfqButton && (
              <button
                type="button"
                onClick={() => setActiveModal('rfq')}
                className="flex items-center gap-2 bg-[#2a6e3a] hover:bg-[#1b4d27] text-white px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md transition cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Request Quote</span>
                <span className="sm:hidden">RFQ</span>
                <span className="bg-[#f5b342] text-[#172e18] text-[11px] font-extrabold px-2 py-0.5 rounded-full">
                  {rfqItems.length}
                </span>
              </button>
            )}

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-[#2a6e3a] rounded-lg cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#e3ede0] px-4 py-3 shadow-lg">
          <div className="flex flex-col gap-2 text-sm font-medium">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`text-left px-3 py-2 rounded-lg cursor-pointer ${
                currentPage === 'home' ? 'bg-[#f4f7ee] text-[#1b4d27] font-bold' : 'text-gray-700 hover:bg-[#f4f7ee]'
              }`}
            >
              Home
            </button>
            {sections.about && (
              <button
                type="button"
                onClick={() => navigateTo('about')}
                className={`text-left px-3 py-2 rounded-lg cursor-pointer ${
                  currentPage === 'about' ? 'bg-[#f4f7ee] text-[#1b4d27] font-bold' : 'text-gray-700 hover:bg-[#f4f7ee]'
                }`}
              >
                About Us
              </button>
            )}
            {sections.products && (
              <button
                type="button"
                onClick={() => navigateTo('home', 'products')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#f4f7ee] text-gray-700 cursor-pointer"
              >
                Products
              </button>
            )}
            {sections.careers && (
              <button
                type="button"
                onClick={() => navigateTo('careers')}
                className={`text-left px-3 py-2 rounded-lg cursor-pointer ${
                  currentPage === 'careers' ? 'bg-[#f4f7ee] text-[#1b4d27] font-bold' : 'text-gray-700 hover:bg-[#f4f7ee]'
                }`}
              >
                Careers
              </button>
            )}
            {sections.faq && (
              <button
                type="button"
                onClick={() => navigateTo('faq')}
                className={`text-left px-3 py-2 rounded-lg cursor-pointer ${
                  currentPage === 'faq' ? 'bg-[#f4f7ee] text-[#1b4d27] font-bold' : 'text-gray-700 hover:bg-[#f4f7ee]'
                }`}
              >
                FAQ
              </button>
            )}
            {sections.blog && (
              <button
                type="button"
                onClick={() => navigateTo('blog')}
                className={`text-left px-3 py-2 rounded-lg cursor-pointer ${
                  currentPage === 'blog' ? 'bg-[#f4f7ee] text-[#1b4d27] font-bold' : 'text-gray-700 hover:bg-[#f4f7ee]'
                }`}
              >
                Blog
              </button>
            )}
            {sections.contact && (
              <button
                type="button"
                onClick={() => navigateTo('home', 'contact')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#f4f7ee] text-[#2a6e3a] font-bold flex items-center gap-2 cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Contact Us</span>
              </button>
            )}

            {sections.products && (
              <div className="pt-2 pb-1 border-t border-gray-100">
                <div className="relative w-full">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search biomass commodities, HS codes..."
                    className="w-full bg-[#f4f7ee] text-xs text-[#172e18] placeholder-gray-400 pl-8 pr-7 py-2 rounded-xl border border-[#e3ede0] focus:outline-hidden focus:border-[#2a6e3a]"
                  />
                  <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-2.5" />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-2 text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
                      aria-label="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
              <SocialLinksBar variant="light" />
              <a
                href={hotlineHref}
                className="flex items-center justify-center gap-2 bg-[#f0f7eb] text-[#2a6e3a] py-2 px-3 rounded-xl text-xs font-bold border border-[#cbe1c3]"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Hotline: {hotline}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
