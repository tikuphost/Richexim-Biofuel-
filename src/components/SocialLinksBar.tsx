import React from 'react';
import {
  Linkedin,
  MessageCircle,
  Youtube,
  Instagram,
  Facebook,
  Twitter,
  Globe,
  Mail
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SocialPlatform } from '../types';

interface SocialLinksBarProps {
  variant?: 'dark' | 'light' | 'topbar';
  showLabels?: boolean;
  className?: string;
}

const isSafeHref = (url: string): boolean => {
  const trimmed = (url || '').trim().toLowerCase();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:')
  );
};

export const renderSocialIcon = (platform: SocialPlatform | string, sizeClass = 'w-4 h-4') => {
  switch (platform) {
    case 'linkedin':
      return <Linkedin className={sizeClass} />;
    case 'whatsapp':
      return <MessageCircle className={sizeClass} />;
    case 'youtube':
      return <Youtube className={sizeClass} />;
    case 'instagram':
      return <Instagram className={sizeClass} />;
    case 'facebook':
      return <Facebook className={sizeClass} />;
    case 'x':
    case 'twitter':
      return <Twitter className={sizeClass} />;
    case 'email':
      return <Mail className={sizeClass} />;
    default:
      return <Globe className={sizeClass} />;
  }
};

export const SocialLinksBar: React.FC<SocialLinksBarProps> = ({
  variant = 'dark',
  showLabels = false,
  className = ''
}) => {
  const { socialLinks, sectionVisibility } = useApp();

  if (!sectionVisibility.components.socialMediaIcons) {
    return null;
  }

  const activeLinks = socialLinks
    .filter((link) => link.enabled && isSafeHref(link.url))
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  if (activeLinks.length === 0) {
    return null;
  }

  if (variant === 'topbar') {
    return (
      <div className={`hidden xl:flex items-center gap-1.5 ${className}`} aria-label="Social Media">
        {activeLinks.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target={link.url.startsWith('http') ? '_blank' : undefined}
            rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
            title={link.handle ? `${link.label} (${link.handle})` : link.label}
            aria-label={link.label}
            className="w-6 h-6 rounded-full bg-white/10 hover:bg-[#f5b342] text-white/90 hover:text-[#172e18] flex items-center justify-center transition"
          >
            {renderSocialIcon(link.platform, 'w-3 h-3')}
          </a>
        ))}
      </div>
    );
  }

  if (variant === 'light') {
    return (
      <div className={`flex flex-wrap items-center gap-2 ${className}`} aria-label="Social Media">
        {activeLinks.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target={link.url.startsWith('http') ? '_blank' : undefined}
            rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
            title={link.handle ? `${link.label} (${link.handle})` : link.label}
            aria-label={link.label}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f0f7eb] hover:bg-[#1b4d27] text-[#1b4d27] hover:text-white border border-[#cbe1c3] transition text-xs font-semibold"
          >
            {renderSocialIcon(link.platform, 'w-4 h-4')}
            {showLabels && <span>{link.label}</span>}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`} aria-label="Social Media">
      {activeLinks.map((link) => (
        <a
          key={link.id}
          href={link.url}
          target={link.url.startsWith('http') ? '_blank' : undefined}
          rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
          title={link.handle ? `${link.label} (${link.handle})` : link.label}
          aria-label={link.label}
          className={`inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-[#f5b342] text-white/85 hover:text-[#172e18] border border-white/10 hover:border-[#f5b342] transition ${
            showLabels ? 'px-3 py-1.5 text-xs font-semibold' : 'w-9 h-9'
          }`}
        >
          {renderSocialIcon(link.platform, 'w-4 h-4')}
          {showLabels && <span>{link.label}</span>}
        </a>
      ))}
    </div>
  );
};
