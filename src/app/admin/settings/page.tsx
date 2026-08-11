'use client';

import React, { useState, useEffect } from 'react';
import { useTheme, DEFAULT_THEME_SETTINGS } from '@/context/ThemeContext';
import { 
  Palette, 
  Image as ImageIcon, 
  Sparkles, 
  RotateCcw, 
  Save, 
  CheckCircle2, 
  Scissors, 
  Eye,
  Type,
  Layout,
  Star
} from 'lucide-react';

export default function ThemeSettingsPage() {
  const { theme, updateTheme, resetTheme } = useTheme();

  const [primaryColor, setPrimaryColor] = useState(theme.primaryColor);
  const [secondaryColor, setSecondaryColor] = useState(theme.secondaryColor);
  const [accentColor, setAccentColor] = useState(theme.accentColor);
  const [logoUrl, setLogoUrl] = useState(theme.logoUrl);
  const [featuredImageUrl, setFeaturedImageUrl] = useState(theme.featuredImageUrl);
  const [siteName, setSiteName] = useState(theme.siteName);
  const [tagline, setTagline] = useState(theme.tagline);
  const [savedSuccessMsg, setSavedSuccessMsg] = useState('');

  // Sync state with context
  useEffect(() => {
    setPrimaryColor(theme.primaryColor);
    setSecondaryColor(theme.secondaryColor);
    setAccentColor(theme.accentColor);
    setLogoUrl(theme.logoUrl);
    setFeaturedImageUrl(theme.featuredImageUrl);
    setSiteName(theme.siteName);
    setTagline(theme.tagline);
  }, [theme]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateTheme({
      primaryColor,
      secondaryColor,
      accentColor,
      logoUrl,
      featuredImageUrl,
      siteName,
      tagline,
    });
    setSavedSuccessMsg('Theme & branding settings updated successfully! Logos, hero photos, and colors applied across the site.');
    setTimeout(() => setSavedSuccessMsg(''), 4000);
  };

  const handleReset = () => {
    resetTheme();
    setPrimaryColor(DEFAULT_THEME_SETTINGS.primaryColor);
    setSecondaryColor(DEFAULT_THEME_SETTINGS.secondaryColor);
    setAccentColor(DEFAULT_THEME_SETTINGS.accentColor);
    setLogoUrl(DEFAULT_THEME_SETTINGS.logoUrl);
    setFeaturedImageUrl(DEFAULT_THEME_SETTINGS.featuredImageUrl);
    setSiteName(DEFAULT_THEME_SETTINGS.siteName);
    setTagline(DEFAULT_THEME_SETTINGS.tagline);
    setSavedSuccessMsg('Theme reset to default Canadian Red & B Diamond branding.');
    setTimeout(() => setSavedSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-xs font-bold text-[var(--primary)] mb-2">
            <Palette className="w-3.5 h-3.5" />
            <span>Theme & Branding Studio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Design & Theme Customization
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Customize basic colors, store logo, featured hero image, and site branding dynamically.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="btn-primary-red px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>Save Theme</span>
          </button>
        </div>
      </div>

      {savedSuccessMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/40 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2.5 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{savedSuccessMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Form Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: Store Logo & Favicon */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <ImageIcon className="w-5 h-5 text-[var(--primary)]" />
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Store Logo & Favicon
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Logo Image URL
                </label>
                <input
                  type="text"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
                  placeholder="https://example.com/logo.png or /bdiamond-logo.png"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Used as header logo, sidebar brand, favicon, and heroicon across the application.
                </p>
              </div>

              {/* Quick Presets */}
              <div>
                <span className="text-[11px] font-bold text-slate-500 block mb-2">Quick Logo Presets:</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setLogoUrl('/bdiamond-logo.png')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                      logoUrl === '/bdiamond-logo.png'
                        ? 'bg-red-50 border-[var(--primary)] text-[var(--primary)]'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[var(--primary)]" />
                    <span>B Diamond Luxury Logo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLogoUrl('')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                      !logoUrl
                        ? 'bg-red-50 border-[var(--primary)] text-[var(--primary)]'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Scissors className="w-3.5 h-3.5" />
                    <span>Stylized Scissors Fallback</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Featured Branding Image */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <Layout className="w-5 h-5 text-[var(--primary)]" />
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Featured Branding Photo (Homepage Hero)
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Featured Image URL
                </label>
                <input
                  type="text"
                  value={featuredImageUrl}
                  onChange={(e) => setFeaturedImageUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
                  placeholder="/bdiamond-hero.png"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Primary hero photo displayed on the homepage, customer booking page, and promotional banners.
                </p>
              </div>

              {/* Quick Image Presets */}
              <div>
                <span className="text-[11px] font-bold text-slate-500 block mb-2">Quick Featured Photo Presets:</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setFeaturedImageUrl('/bdiamond-hero.png')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                      featuredImageUrl === '/bdiamond-hero.png'
                        ? 'bg-red-50 border-[var(--primary)] text-[var(--primary)]'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5 text-[var(--primary)]" />
                    <span>B Diamond Luxury Interior</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFeaturedImageUrl('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      featuredImageUrl.includes('unsplash')
                        ? 'bg-red-50 border-[var(--primary)] text-[var(--primary)]'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span>Modern Salon Studio</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Colors */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <Palette className="w-5 h-5 text-[var(--primary)]" />
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Basic Color Palette
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Primary Color (Canadian Red)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-10 h-10 rounded-xl border border-slate-200 cursor-pointer p-0.5"
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Secondary Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={secondaryColor}
                    onChange={(e) => setSecondaryColor(e.target.value)}
                    className="w-10 h-10 rounded-xl border border-slate-200 cursor-pointer p-0.5"
                  />
                  <input
                    type="text"
                    value={secondaryColor}
                    onChange={(e) => setSecondaryColor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Accent Color (Cash/Pay)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-10 h-10 rounded-xl border border-slate-200 cursor-pointer p-0.5"
                  />
                  <input
                    type="text"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-mono uppercase"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Site Titles */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <Type className="w-5 h-5 text-[var(--primary)]" />
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Site Branding Titles
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Site Name
                </label>
                <input
                  type="text"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Tagline / Subtitle
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Design Preview */}
        <div className="space-y-6">
          <div className="sticky top-20 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-[var(--primary)]" />
                <span>Live Branding Preview</span>
              </h3>
            </div>

            {/* Preview Card 1: Logo & Header */}
            <div className="glass-card p-5 rounded-3xl space-y-4">
              <span className="text-[11px] font-bold text-slate-400 block">Navigation Logo Preview:</span>
              <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center gap-3">
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo Preview" className="w-10 h-10 object-contain rounded-xl" />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[var(--primary)] to-[#ef4444] text-white flex items-center justify-center font-bold">
                    <Scissors className="w-5 h-5" />
                  </div>
                )}
                <div>
                  <h4 className="text-sm font-extrabold tracking-tight">{siteName}</h4>
                  <p className="text-[10px] text-slate-400 font-medium">{tagline}</p>
                </div>
              </div>
            </div>

            {/* Preview Card 2: Featured Hero Image */}
            <div className="glass-card p-5 rounded-3xl space-y-3">
              <span className="text-[11px] font-bold text-slate-400 block">Homepage Hero Featured Image Preview:</span>
              <div className="relative rounded-2xl overflow-hidden aspect-video shadow-lg">
                <img
                  src={featuredImageUrl}
                  alt="Featured Branding Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-3 flex flex-col justify-end">
                  <span className="text-[10px] font-extrabold text-white px-2 py-0.5 rounded-full bg-[var(--primary)] w-fit mb-1">
                    Featured Branding
                  </span>
                  <p className="text-xs font-bold text-white">{siteName}</p>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="w-full btn-primary-red py-3 px-4 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg"
            >
              <Save className="w-4 h-4" />
              <span>Apply Theme Changes Now</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
