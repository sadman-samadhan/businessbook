'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { 
  Bell, 
  Search, 
  Sun, 
  Moon, 
  Building2, 
  LogOut, 
  ChevronDown,
  Scissors
} from 'lucide-react';

export function Navbar() {
  const { user, logout } = useAuth();
  const { theme } = useTheme();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-slate-200/80 dark:border-slate-800/80 px-4 md:px-6 h-16 flex items-center justify-between shadow-xs">
      {/* Brand & Branch Selector */}
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          {theme.logoUrl ? (
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md shadow-red-900/20 group-hover:scale-105 transition-transform flex items-center justify-center bg-slate-900 border border-slate-800">
              <img src={theme.logoUrl} alt="Store Logo" className="w-full h-full object-contain p-0.5" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#bf1f22] to-[#ef4444] text-white flex items-center justify-center font-bold shadow-md shadow-red-900/20 group-hover:scale-105 transition-transform">
              <Scissors className="w-5 h-5" />
            </div>
          )}
          <div>
            <div className="flex items-center gap-1.5 font-extrabold text-base tracking-tight leading-none text-slate-900 dark:text-white">
              {theme.siteName || 'B DIAMOND BEAUTY'}
            </div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
              {theme.tagline || 'Salon & Barber OS'}
            </span>
          </div>
        </Link>

        {/* Branch Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/40 text-xs font-semibold text-[#bf1f22] dark:text-red-400">
          <Building2 className="w-3.5 h-3.5" />
          <span>Main Branch (Downtown)</span>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="hidden md:flex items-center max-w-sm w-full mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            placeholder="Search appointments, staff, services, invoices..."
            className="w-full pl-9 pr-4 py-1.5 text-xs rounded-xl bg-slate-100/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#bf1f22]/30 focus:border-[#bf1f22]"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Toggle Dark/Light Mode"
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#bf1f22]" />
        </button>

        {/* User Profile Menu & Direct Logout */}
        <div className="relative">
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-rose-700 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="hidden lg:block text-left">
              <div className="text-xs font-bold leading-none text-slate-900 dark:text-white">
                {user?.name || 'Business Owner'}
              </div>
              <span className="text-[10px] text-[#bf1f22] font-extrabold uppercase">
                {user?.role || 'ADMIN'}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {isUserMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl py-1 z-50 animate-fade-in">
              <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-bold text-slate-900 dark:text-white">{user?.name || 'Business Owner'}</p>
                <p className="text-[10px] text-slate-400 truncate">{user?.userid || 'admin@system.com'}</p>
              </div>

              <button
                onClick={() => {
                  setIsUserMenuOpen(false);
                  logout();
                }}
                className="w-full flex items-center gap-2 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
