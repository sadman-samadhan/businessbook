'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useRouter } from 'next/navigation';
import {
  Scissors, ArrowRight, Sparkles, CheckCircle2, UserCheck,
  Building2, ChevronRight, Star
} from 'lucide-react';

export default function PublicLandingPage() {
  const { token, user, isLoading } = useAuth();
  const { theme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && token && user) {
      router.push(user.role === 'CUSTOMER' ? '/customer/profile' : '/admin/dashboard');
    }
  }, [token, user, isLoading, router]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {theme.logoUrl ? (
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 flex items-center justify-center bg-white">
              <img src={theme.logoUrl} alt="Logo" className="w-full h-full object-contain p-0.5" />
            </div>
          ) : (
            <div className="w-9 h-9 rounded-xl bg-[var(--primary)] text-white flex items-center justify-center shadow-sm">
              <Scissors className="w-4.5 h-4.5" />
            </div>
          )}
          <div>
            <div className="font-bold text-sm text-slate-900 dark:text-white leading-none">
              {theme.siteName || 'B DIAMOND BEAUTY'}
            </div>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
              {theme.tagline || 'Booking & Invoicing & Staff Management OS'}
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-500">
          <a href="#branding" className="hover:text-[var(--primary)] transition-colors">Branding</a>
          <a href="#portals" className="hover:text-[var(--primary)] transition-colors">Portals</a>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/login" className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-[var(--primary)] transition-colors">
            Sign In
          </Link>
          <Link href="/login" className="btn-primary-red px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5">
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-20 px-6 max-w-5xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/30 text-xs font-semibold text-[var(--primary)] mb-8">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>All-in-One Salon & Barber Management Platform</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.15] text-slate-900 dark:text-white max-w-3xl">
          Complete <span className="gradient-text-red">Booking, Accounting</span> & Staff OS
        </h1>

        <p className="mt-5 max-w-xl text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          Streamline appointment scheduling, cash invoicing, staff management, and general ledger accounting in one unified platform.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
          <Link
            href="/login?role=admin"
            className="btn-primary-red px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2"
          >
            <span>Login as Business Owner</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/login?role=customer"
            className="px-6 py-3 rounded-xl text-sm font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-300 transition-all flex items-center gap-2"
          >
            <UserCheck className="w-4 h-4 text-[var(--primary)]" />
            <span>Login as Customer</span>
          </Link>
        </div>
      </section>

      {/* Featured Branding */}
      <section id="branding" className="pb-16 px-6 max-w-5xl mx-auto w-full">
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg">
          <div className="aspect-[21/9] w-full relative">
            <img
              src={theme.featuredImageUrl || '/bdiamond-hero.png'}
              alt={`${theme.siteName} Featured`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6 sm:p-10 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-1 rounded-full bg-[var(--primary)] text-white text-[11px] font-semibold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                  Featured Salon
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white text-[11px] font-medium border border-white/20">
                  Canada
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Welcome to {theme.siteName || 'B Diamond Beauty Salon'}
              </h2>
              <p className="text-xs text-white/70 max-w-lg mt-1">
                Experience world-class beauty styling, luxury treatment rooms, and seamless cash-enabled appointments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portals */}
      <section id="portals" className="py-16 px-6 max-w-5xl mx-auto w-full">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Designed for Business Owners & Customers
          </h2>
          <p className="text-sm text-slate-500 mt-2">Select a portal to access your features.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Admin Portal Card */}
          <div className="glass-card p-7 rounded-2xl space-y-4 hover:shadow-md transition-shadow">
            <div className="w-11 h-11 rounded-xl bg-red-50 dark:bg-red-950/30 text-[var(--primary)] flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Business Owner & Admin OS</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Full control over salon operations, live calendar, staff schedules, cash invoice recording, general ledger, expenses, and payroll.
            </p>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pt-1">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />Live Appointments & Availability</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />Cash Register & Invoicing</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />Chart of Accounts & Payroll</li>
            </ul>
            <Link href="/login?role=admin" className="btn-primary-red w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 mt-2">
              Access Admin Portal <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Customer Portal Card */}
          <div className="glass-card p-7 rounded-2xl space-y-4 hover:shadow-md transition-shadow">
            <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-600 flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Customer Self-Booking Portal</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Book salon appointments, choose specialists, check loyalty points & membership tiers, and manage upcoming visits.
            </p>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pt-1">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />Self-Service Appointment Wizard</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />Loyalty & VIP Tier Badges</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />Upcoming Visits & History</li>
            </ul>
            <Link href="/login?role=customer" className="w-full py-2.5 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-all flex items-center justify-center gap-2 mt-2">
              Access Customer Portal <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 dark:border-slate-800 py-6 px-6 text-center text-xs text-slate-400">
        <p>© 2026 {theme.siteName || 'B Diamond Beauty Salon'}. All rights reserved.</p>
      </footer>
    </div>
  );
}
