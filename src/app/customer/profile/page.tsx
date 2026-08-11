'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Plus, 
  LayoutDashboard, 
  Gift, 
  Star, 
  Award, 
  Pencil, 
  Camera, 
  Sparkles, 
  ChevronRight, 
  CheckCircle2 
} from 'lucide-react';

export default function CustomerProfilePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'settings'>('overview');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/40 text-xs font-bold text-[var(--primary)] dark:text-red-400 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>B Diamond Customer Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Welcome back, Sarah
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Your appointment overview, loyalty rewards, and account settings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/customer/book"
            className="btn-primary-red px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Book Appointment</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Total Visits */}
        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">Total Visits</span>
            <LayoutDashboard className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">12</span>
            <p className="text-[11px] font-medium text-emerald-600 mt-0.5">+2 from last month</p>
          </div>
        </div>

        {/* Stat 2: Next Visit */}
        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">Next Visit</span>
            <Calendar className="w-4 h-4 text-[var(--primary)]" />
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-[var(--primary)] dark:text-red-400">In 3 Days</span>
            <p className="text-[11px] font-medium text-slate-400 mt-0.5">Jan 24, 2024 at 10:00 AM</p>
          </div>
        </div>

        {/* Stat 3: Loyalty Points */}
        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">Loyalty Points</span>
            <Gift className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">1,250</span>
            <p className="text-[11px] font-medium text-amber-600 mt-0.5">+150 earned this month</p>
          </div>
        </div>

        {/* Stat 4: Member Tier */}
        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold">Member Tier</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">Gold</span>
            <p className="text-[11px] font-medium text-slate-400 mt-0.5">10% discount active</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80 w-fit">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all ${
            activeTab === 'overview'
              ? 'bg-[var(--primary)] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('bookings')}
          className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all ${
            activeTab === 'bookings'
              ? 'bg-[var(--primary)] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          Bookings
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all ${
            activeTab === 'settings'
              ? 'bg-[var(--primary)] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          Settings
        </button>
      </div>

      {/* Tab Content: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
            {/* Left Box: Upcoming Appointment (4 cols) */}
            <div className="lg:col-span-4 glass-card p-6 rounded-3xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/50 text-[var(--primary)]">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Upcoming Appointment
                    </h3>
                    <p className="text-xs text-slate-400">Your next scheduled booking</p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Confirmed
                </span>
              </div>

              {/* Appointment Card Box */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Bridal Styling & Premium Hair Cut
                    </h4>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[var(--primary)]" />
                      Downtown Luxury Branch • B Diamond Salon
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-[var(--primary)]" />
                    <span>Jan 24, 2024</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-[var(--primary)]" />
                    <span>10:00 AM - 11:30 AM</span>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <Link
                    href="/customer/book"
                    className="btn-primary-red px-4 py-2 rounded-xl text-xs font-extrabold"
                  >
                    Manage Booking
                  </Link>
                  <button
                    onClick={() => alert('Reschedule request sent to B Diamond Salon!')}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100"
                  >
                    Reschedule
                  </button>
                </div>
              </div>
            </div>

            {/* Right Box: Profile Card (3 cols) */}
            <div className="lg:col-span-3 glass-card p-6 rounded-3xl relative">
              <button className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800">
                <Pencil className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-red-500/20 bg-gradient-to-tr from-[var(--primary)] to-rose-400 text-white flex items-center justify-center font-extrabold text-2xl">
                    SJ
                  </div>
                  <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-[var(--primary)] text-white shadow-md">
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Sarah Jenkins
                  </h3>
                  <p className="text-xs text-slate-400">sarah.j@example.com</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-[10px] font-extrabold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-500" />
                      Gold
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-950 text-[var(--primary)] dark:text-red-400 text-[10px] font-extrabold flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      VIP Platinum
                    </span>
                  </div>
                </div>
              </div>

              {/* Stat Matrix */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Visits</p>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white">24</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Points</p>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white">1,280</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Bookings</p>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white">12</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Reviews</p>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white">8</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Services for Customer */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Recommended Services for You
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                    Scalp Treatment & Wash
                  </h4>
                  <p className="text-[11px] text-slate-400">Perfect add-on for your hair cut</p>
                  <p className="text-xs font-extrabold text-[var(--primary)] dark:text-red-400 mt-1">$45.00 CAD</p>
                </div>
                <Link
                  href="/customer/book"
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 text-slate-700 hover:text-[var(--primary)] flex items-center gap-1 shadow-xs"
                >
                  <span>Quick Book</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                    Glossing & Shine Service
                  </h4>
                  <p className="text-[11px] text-slate-400">Keep your hair color vibrant</p>
                  <p className="text-xs font-extrabold text-[var(--primary)] dark:text-red-400 mt-1">$60.00 CAD</p>
                </div>
                <Link
                  href="/customer/book"
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 text-slate-700 hover:text-[var(--primary)] flex items-center gap-1 shadow-xs"
                >
                  <span>Quick Book</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Bookings */}
      {activeTab === 'bookings' && (
        <div className="glass-card p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            My Past & Upcoming Bookings
          </h3>
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Bridal Styling & Hair Cut</p>
                <p className="text-[11px] text-slate-400">Jan 24, 2024 • 10:00 AM • Elena Rostova</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-700">Confirmed</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Luxury Hair Coloring</p>
                <p className="text-[11px] text-slate-400">Dec 12, 2023 • 02:00 PM • Sophia Martinez</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-slate-200 text-slate-700">Completed</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Settings */}
      {activeTab === 'settings' && (
        <div className="glass-card p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Account & Notification Preferences
          </h3>
          <div className="space-y-3 max-w-md">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input type="text" defaultValue="Sarah Jenkins" className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-medium" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
              <input type="text" defaultValue="+1 (555) 234-5678" className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-medium" />
            </div>
            <button className="btn-primary-red px-5 py-2 rounded-xl text-xs font-extrabold">Save Changes</button>
          </div>
        </div>
      )}
    </div>
  );
}
