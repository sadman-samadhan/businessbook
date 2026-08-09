'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoUrl: string;
  featuredImageUrl: string;
  siteName: string;
  tagline: string;
}

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  primaryColor: '#BF1F22',
  secondaryColor: '#DC2626',
  accentColor: '#059669',
  logoUrl: '/bdiamond-logo.png',
  featuredImageUrl: '/bdiamond-hero.png',
  siteName: 'B DIAMOND BEAUTY',
  tagline: 'Booking, Invoicing & Staff Management OS',
};

interface ThemeContextType {
  theme: ThemeSettings;
  updateTheme: (newSettings: Partial<ThemeSettings>) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme_branding_settings');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setTheme((prev) => ({ ...prev, ...parsed }));
        } catch (e) {
          console.warn('Failed to parse stored theme settings:', e);
        }
      }
    }
  }, []);

  // Update CSS Variables & Favicon whenever theme changes
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    root.style.setProperty('--theme-primary', theme.primaryColor);
    root.style.setProperty('--theme-secondary', theme.secondaryColor);
    root.style.setProperty('--theme-accent', theme.accentColor);

    // Dynamic Favicon Update
    if (theme.logoUrl) {
      let favicon = document.querySelector<HTMLLinkElement>("link[rel*='icon']");
      if (!favicon) {
        favicon = document.createElement('link');
        favicon.rel = 'icon';
        document.getElementsByTagName('head')[0].appendChild(favicon);
      }
      favicon.href = theme.logoUrl;
    }
  }, [theme]);

  const updateTheme = (newSettings: Partial<ThemeSettings>) => {
    setTheme((prev) => {
      const updated = { ...prev, ...newSettings };
      if (typeof window !== 'undefined') {
        localStorage.setItem('theme_branding_settings', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const resetTheme = () => {
    setTheme(DEFAULT_THEME_SETTINGS);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('theme_branding_settings');
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, updateTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
