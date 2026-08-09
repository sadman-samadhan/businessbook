'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useRouter } from 'next/navigation';
import { 
  Scissors, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  UserCheck, 
  Building2,
  ChevronRight,
  Star,
  Award
} from 'lucide-react';

export default function PublicLandingPage() {
  const { token, user } = useAuth();
  const { theme } = useTheme();
  const router = useRouter();

  // If user is already logged in, redirect to their respective portal
  if (token && user) {
    if (user.role === 'CUSTOMER') {
      router.push('/customer/profile');
    } else {
      router.push('/admin/dashboard');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Top Public Header */}
      <header className="sticky top-0 z-50 w-full glass border-b border-slate-200/80 dark:border-slate-800/80 px-6 h-16 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2.5">
          {theme.logoUrl ? (
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md shadow-red-900/20 flex items-center justify-center bg-slate-900 border border-slate-800">
              <img src={theme.logoUrl} alt="Store Logo" className="w-full h-full object-contain p-0.5" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#bf1f22] to-[#ef4444] text-white flex items-center justify-center font-bold shadow-md shadow-red-900/20">
              <Scissors className="w-5 h-5" />
            </div>
          )}
          <div>
            <div className="flex items-center gap-1.5 font-extrabold text-base tracking-tight leading-none">
              {theme.siteName || 'B DIAMOND BEAUTY'}
            </div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
              {theme.tagline || 'Salon & Barber OS'}
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-bold text-slate-600 dark:text-slate-300">
          <a href="#branding" className="hover:text-[#bf1f22] transition-colors">Featured Branding</a>
          <a href="#portals" className="hover:text-[#bf1f22] transition-colors">Portals</a>
          <a href="#features" className="hover:text-[#bf1f22] transition-colors">System OS</a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:text-[#bf1f22] transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/login"
            className="btn-primary-red px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-md"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 px-6 max-w-6xl mx-auto text-center flex flex-col items-center justify-center">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/40 text-xs font-extrabold text-[#bf1f22] dark:text-red-400 mb-6 backdrop-blur-md shadow-xs">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>The All-in-One Salon & Barber Management Platform</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-white max-w-4xl">
          Complete <span className="gradient-text-red">Booking, Accounting</span> & Staff OS for {theme.siteName || 'B Diamond'}
        </h1>

        <p className="mt-6 max-w-2xl text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
          Streamline appointment scheduling, cash register invoicing, staff management, and general ledger accounting in one unified platform tailored for Canadian business operations.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            href="/login?role=admin"
            className="w-full sm:w-auto btn-primary-red px-8 py-3.5 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg"
          >
            <span>Login as Business Owner</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/login?role=customer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all shadow-xs flex items-center justify-center gap-2"
          >
            <UserCheck className="w-4 h-4 text-[#bf1f22]" />
            <span>Login as Customer</span>
          </Link>
        </div>
      </section>

      {/* Featured Branding Photo Section */}
      <section id="branding" className="py-12 px-6 max-w-6xl mx-auto w-full">
        <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl group">
          <div className="aspect-[21/9] w-full relative">
            <img
              src={theme.featuredImageUrl || '/bdiamond-hero.png'}
              alt={`${theme.siteName} Featured Branding`}
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-6 sm:p-12 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#bf1f22] text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md">
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>Featured Salon Studio</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold border border-white/30">
                  Canada Official Client
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Welcome to {theme.siteName || 'B Diamond Beauty Salon'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1">
                Experience world-class beauty styling, luxury treatment rooms, and seamless cash-enabled appointments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portals Showcase Section */}
      <section id="portals" className="py-16 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Designed for Both Business Owners & Customers
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Select a portal to access specialized features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Business Owner Portal */}
          <div className="glass-card p-8 rounded-3xl space-y-4 border border-slate-200 dark:border-slate-800 relative group hover:border-[#bf1f22]/50 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#bf1f22] to-rose-500 text-white flex items-center justify-center font-bold shadow-md">
              <Building2 className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Business Owner & Admin OS
            </h3>

            <p className="text-xs text-slate-500 leading-relaxed">
              Full control over salon operations, live calendar, staff schedules, cash invoice recording, general ledger trial balance, business expenses, and payroll.
            </p>

            <ul className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-300 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Live Appointments Calendar & Availability Engine</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Enforced Phase 1 Cash Register & Invoicing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Chart of Accounts, Expenses & Staff Payroll</span>
              </li>
            </ul>

            <div className="pt-4">
              <Link
                href="/login?role=admin"
                className="btn-primary-red w-full py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-md"
              >
                <span>Access Admin Portal</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Customer Portal */}
          <div className="glass-card p-8 rounded-3xl space-y-4 border border-slate-200 dark:border-slate-800 relative group hover:border-[#bf1f22]/50 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center font-bold shadow-md">
              <UserCheck className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Customer Profile & Self-Booking Portal
            </h3>

            <p className="text-xs text-slate-500 leading-relaxed">
              A dedicated client portal for booking salon appointments, choosing specialists, checking loyalty points & membership tiers, and managing upcoming visits.
            </p>

            <ul className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-300 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Interactive Self-Service Appointment Wizard</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Loyalty Points & VIP Gold/Platinum Tier Badges</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Upcoming Visits & Personalized Recommendations</span>
              </li>
            </ul>

            <div className="pt-4">
              <Link
                href="/login?role=customer"
                className="w-full py-3 rounded-xl text-xs font-extrabold bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span>Access Customer Portal</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 px-6 text-center text-xs text-slate-400">
        <p>© 2026 {theme.siteName || 'B Diamond Beauty Salon'}. All rights reserved. Developed for Canada Market.</p>
      </footer>
    </div>
  );
}
