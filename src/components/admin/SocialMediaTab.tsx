import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  ExternalLink,
  Share2,
  Eye,
  EyeOff
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SocialMediaLink, SocialPlatform } from '../../types';
import { renderSocialIcon } from '../SocialLinksBar';

const PLATFORM_OPTIONS: { value: SocialPlatform; label: string; placeholderUrl: string }[] = [
  { value: 'linkedin', label: 'LinkedIn', placeholderUrl: 'https://www.linkedin.com/company/richmount-biofuels' },
  { value: 'whatsapp', label: 'WhatsApp', placeholderUrl: 'https://wa.me/918921517645' },
  { value: 'youtube', label: 'YouTube', placeholderUrl: 'https://www.youtube.com/@richmountbiofuels' },
  { value: 'instagram', label: 'Instagram', placeholderUrl: 'https://www.instagram.com/richmountbiofuels' },
  { value: 'facebook', label: 'Facebook', placeholderUrl: 'https://www.facebook.com/richmountbiofuels' },
  { value: 'x', label: 'X / Twitter', placeholderUrl: 'https://x.com/richmountbio' },
  { value: 'website', label: 'Website / Portal', placeholderUrl: 'https://www.richmountbiofuels.com' },
  { value: 'email', label: 'Direct Email', placeholderUrl: 'mailto:info@richmountbiofuels.com' }
];

const isSafeUrl = (val: string) => {
  const t = val.trim().toLowerCase();
  return t.startsWith('https://') || t.startsWith('http://') || t.startsWith('mailto:') || t.startsWith('tel:');
};

export const SocialMediaTab: React.FC = () => {
  const {
    socialLinks,
    addSocialLink,
    updateSocialLink,
    deleteSocialLink,
    sectionVisibility,
    toggleComponentVisibility
  } = useApp();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [formPlatform, setFormPlatform] = useState<SocialPlatform>('linkedin');
  const [formLabel, setFormLabel] = useState('');
  const [formUrl, setFormUrl] = useState('');
  const [formHandle, setFormHandle] = useState('');
  const [formEnabled, setFormEnabled] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormPlatform('linkedin');
    setFormLabel('');
    setFormUrl('');
    setFormHandle('');
    setFormEnabled(true);
    setFormError(null);
  };

  const startEdit = (link: SocialMediaLink) => {
    setEditingId(link.id);
    setFormPlatform((link.platform === 'twitter' ? 'x' : link.platform) as SocialPlatform);
    setFormLabel(link.label);
    setFormUrl(link.url);
    setFormHandle(link.handle || '');
    setFormEnabled(link.enabled);
    setFormError(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const trimmedLabel = formLabel.trim();
    const trimmedUrl = formUrl.trim();
    if (!trimmedLabel) {
      setFormError('Please enter a display name (e.g., LinkedIn).');
      return;
    }
    if (!isSafeUrl(trimmedUrl)) {
      setFormError('URL must start with https://, http://, mailto:, or tel:.');
      return;
    }

    if (editingId) {
      await updateSocialLink(editingId, {
        platform: formPlatform,
        label: trimmedLabel,
        url: trimmedUrl,
        handle: formHandle.trim(),
        enabled: formEnabled
      });
      showNotice('Social media link updated in SQL and synced to the website.');
    } else {
      await addSocialLink({
        platform: formPlatform,
        label: trimmedLabel,
        url: trimmedUrl,
        handle: formHandle.trim(),
        enabled: formEnabled,
        sortOrder: socialLinks.length + 1
      });
      showNotice('New social media link saved to SQL and published.');
    }
    resetForm();
  };

  const activeCount = socialLinks.filter((s) => s.enabled).length;
  const masterVisible = sectionVisibility.components.socialMediaIcons;

  return (
    <div className="space-y-6">
      {/* Master Visibility Control Banner */}
      <div className="bg-white rounded-2xl border border-[#e3ede0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#e8f3e2] text-[#1b4d27] flex items-center justify-center shrink-0">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-heading text-base font-bold text-[#172e18]">
              Social Media Icons on Website
            </h2>
            <p className="text-xs text-gray-600 mt-0.5">
              Changes here update the Header bar, Contact Us card, and Website Footer automatically. ({activeCount} active of {socialLinks.length})
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleComponentVisibility('socialMediaIcons', !masterVisible)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
            masterVisible
              ? 'bg-[#e8f3e2] text-[#1b4d27] border border-[#b9d9b2]'
              : 'bg-gray-100 text-gray-600 border border-gray-200'
          }`}
        >
          {masterVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          <span>{masterVisible ? 'Icons Visible on Website' : 'Icons Hidden on Website'}</span>
        </button>
      </div>

      {savedNotice && (
        <div className="p-3.5 rounded-xl bg-[#e8f3e2] border border-[#b9d9b2] text-xs font-semibold text-[#1b4d27] flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{savedNotice}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Add / Edit Social Link Form */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#e3ede0] p-5 shadow-xs h-fit">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-sm font-bold text-[#172e18]">
              {editingId ? 'Edit Social Media Link' : 'Add Social Media Link'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-gray-500 hover:text-gray-800 inline-flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel</span>
              </button>
            )}
          </div>

          {formError && (
            <div className="mb-3 p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {formError}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-bold text-gray-700 mb-1">Platform</label>
              <select
                value={formPlatform}
                onChange={(e) => {
                  const next = e.target.value as SocialPlatform;
                  setFormPlatform(next);
                  if (!formLabel) {
                    const found = PLATFORM_OPTIONS.find((p) => p.value === next);
                    if (found) setFormLabel(found.label);
                  }
                }}
                className="w-full bg-[#f9fbf7] px-3 py-2.5 rounded-xl border border-gray-300 focus:border-[#2a6e3a] focus:bg-white"
              >
                {PLATFORM_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Button Label *</label>
              <input
                type="text"
                required
                value={formLabel}
                onChange={(e) => setFormLabel(e.target.value)}
                placeholder="e.g. LinkedIn, WhatsApp Trade Desk"
                className="w-full bg-[#f9fbf7] px-3 py-2.5 rounded-xl border border-gray-300 focus:border-[#2a6e3a] focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Profile URL *</label>
              <input
                type="text"
                required
                value={formUrl}
                onChange={(e) => setFormUrl(e.target.value)}
                placeholder={
                  PLATFORM_OPTIONS.find((p) => p.value === formPlatform)?.placeholderUrl || 'https://...'
                }
                className="w-full bg-[#f9fbf7] px-3 py-2.5 rounded-xl border border-gray-300 focus:border-[#2a6e3a] focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Handle / Display Text (Optional)</label>
              <input
                type="text"
                value={formHandle}
                onChange={(e) => setFormHandle(e.target.value)}
                placeholder="e.g. @richmountbiofuels or +91 8921517645"
                className="w-full bg-[#f9fbf7] px-3 py-2.5 rounded-xl border border-gray-300 focus:border-[#2a6e3a] focus:bg-white"
              />
            </div>

            <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formEnabled}
                onChange={(e) => setFormEnabled(e.target.checked)}
                className="w-4 h-4 accent-[#2a6e3a] rounded"
              />
              <span className="font-semibold text-gray-700">Show on live website immediately</span>
            </label>

            <button
              type="submit"
              className="w-full bg-[#1b4d27] hover:bg-[#2a6e3a] text-white font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
            >
              {editingId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{editingId ? 'Save Changes to SQL' : 'Add Social Link to SQL'}</span>
            </button>
          </form>
        </div>

        {/* Social Links List */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#e3ede0] p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="font-heading text-sm font-bold text-[#172e18]">
              Configured Social Channels ({socialLinks.length})
            </h3>
            <span className="text-[11px] text-gray-500">Stored in SQL table: social_links</span>
          </div>

          {socialLinks.length === 0 ? (
            <p className="text-xs text-gray-500 py-8 text-center">
              No social media links yet. Add your first channel using the form on the left.
            </p>
          ) : (
            <div className="space-y-2.5">
              {socialLinks.map((link) => (
                <div
                  key={link.id}
                  className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition ${
                    link.enabled
                      ? 'bg-[#f9fbf7] border-[#dce7d7]'
                      : 'bg-gray-50 border-gray-200 opacity-75'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        link.enabled ? 'bg-[#1b4d27] text-[#f5b342]' : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {renderSocialIcon(link.platform, 'w-5 h-5')}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#172e18] truncate">{link.label}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            link.enabled
                              ? 'bg-[#e8f3e2] text-[#1b4d27]'
                              : 'bg-gray-200 text-gray-600'
                          }`}
                        >
                          {link.enabled ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-[#2a6e3a] hover:underline inline-flex items-center gap-1 truncate max-w-full"
                      >
                        <span className="truncate">{link.url}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateSocialLink(link.id, { enabled: !link.enabled })}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                        link.enabled
                          ? 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-[#e8f3e2] hover:bg-[#d8ebd0] text-[#1b4d27] border border-[#b9d9b2]'
                      }`}
                    >
                      {link.enabled ? 'Disable' : 'Enable'}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(link)}
                      className="p-2 rounded-lg text-gray-600 hover:text-[#1b4d27] hover:bg-[#e8f3e2] transition cursor-pointer"
                      title="Edit link"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSocialLink(link.id)}
                      className="p-2 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                      title="Delete link"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
