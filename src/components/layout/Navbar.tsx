'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Bell, Search, Sun, Moon, Building2, LogOut, ChevronDown, Scissors } from 'lucide-react';

export function Navbar() {
  const { user, logout } = useAuth();
  const { theme } = useTheme();
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark', !isDark);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 md:px-6 h-14 flex items-center justify-between">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2 group">
          {theme.logoUrl ? (
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 flex items-center justify-center bg-white">
              <img src={theme.logoUrl} alt="Logo" className="w-full h-full object-contain p-0.5" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-lg bg-[var(--primary)] text-white flex items-center justify-center shadow-sm">
              <Scissors className="w-4 h-4" />
            </div>
          )}
          <div>
            <div className="font-bold text-sm text-slate-900 dark:text-white leading-none">
              {theme.siteName || 'B DIAMOND BEAUTY'}
            </div>
            <span className="text-[9px] font-medium text-slate-400 uppercase tracking-wider">
              {theme.tagline || 'Admin OS'}
            </span>
          </div>
        </Link>

        <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <Building2 className="w-3 h-3" />
          <span>Main Branch</span>
        </div>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center max-w-xs w-full mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="search"
            placeholder="Search..."
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button onClick={toggleTheme} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>

        <button className="relative p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[var(--primary)]" />
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="w-7 h-7 rounded-md bg-[var(--primary)] text-white flex items-center justify-center text-xs font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div className="hidden lg:block text-left">
              <div className="text-xs font-medium text-slate-700 dark:text-white leading-none">
                {user?.name || 'Admin'}
              </div>
              <span className="text-[10px] text-[var(--primary)] font-semibold">{user?.role || 'ADMIN'}</span>
            </div>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-1 w-44 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg py-1 z-50 animate-fade-in">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-medium text-slate-700 dark:text-white">{user?.name || 'Admin'}</p>
                <p className="text-[10px] text-slate-400 truncate">{user?.userid || 'admin@system.com'}</p>
              </div>
              <button
                onClick={() => { setMenuOpen(false); logout(); }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
