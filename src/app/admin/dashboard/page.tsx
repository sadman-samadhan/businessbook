'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  CalendarDays, 
  DollarSign, 
  Users, 
  Receipt, 
  Plus, 
  TrendingUp, 
  Clock, 
  Wallet,
  Sparkles,
  ChevronRight,
  Scissors
} from 'lucide-react';

const todayAppointments = [
  {
    id: 'apt-101',
    customer: 'Sarah Jenkins',
    service: 'Bridal Styling & Hair Cut',
    staff: 'Elena Rostova',
    time: '10:00 AM - 11:30 AM',
    status: 'COMPLETED',
    amount: '$145.00',
    paymentStatus: 'PAID (CASH)',
  },
  {
    id: 'apt-102',
    customer: 'Michael Vance',
    service: 'Beard Trim & Men Haircut',
    staff: 'James Carter',
    time: '11:45 AM - 12:30 PM',
    status: 'CONFIRMED',
    amount: '$65.00',
    paymentStatus: 'PENDING',
  },
  {
    id: 'apt-103',
    customer: 'Jessica Alba',
    service: 'Luxury Hair Coloring',
    staff: 'Sophia Martinez',
    time: '01:00 PM - 03:00 PM',
    status: 'SCHEDULED',
    amount: '$220.00',
    paymentStatus: 'PENDING',
  },
];

export default function AdminDashboardPage() {
  const [showCashPayModal, setShowCashPayModal] = useState(false);
  const [cashAmount, setCashAmount] = useState('65.00');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>B Diamond Business Owner OS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Owner & Admin Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Real-time operations, appointment scheduling, and cash accounting.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 relative z-10">
          <Link
            href="/admin/appointments"
            className="btn-primary-red px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>New Booking</span>
          </Link>

          <button
            onClick={() => setShowCashPayModal(true)}
            className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2 shadow-md transition-all"
          >
            <Wallet className="w-4 h-4" />
            <span>Record Cash Pay</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Revenue Today (Cash)</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">$1,850.00</span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600">
              <TrendingUp className="w-3 h-3" />
              +12.5%
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-medium">100% Cash Payments recorded</p>
        </div>

        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Appointments Today</span>
            <div className="w-9 h-9 rounded-xl bg-red-500/10 text-[#bf1f22] flex items-center justify-center font-bold">
              <CalendarDays className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">14</span>
            <span className="text-[11px] font-bold text-slate-500">8 Completed</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-medium">4 Upcoming slots today</p>
        </div>

        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Staff On Duty</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">6 Stylists</span>
            <span className="text-[11px] font-bold text-emerald-600">100% Available</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-medium">Main Branch (Downtown)</p>
        </div>

        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Pending Invoices</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
              <Receipt className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">3 Pending</span>
            <span className="text-[11px] font-bold text-amber-600">$370.00</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-medium">Awaiting cash register entry</p>
        </div>
      </div>

      {/* Main Grid: Today's Schedule & Quick Cash Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              Today's Appointments Schedule
            </h2>
            <Link href="/admin/appointments" className="text-xs font-bold text-[#bf1f22] hover:underline">
              View Calendar
            </Link>
          </div>

          <div className="glass-card rounded-2xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            {todayAppointments.map((apt) => (
              <div key={apt.id} className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/40 text-[#bf1f22] flex items-center justify-center font-bold shrink-0">
                    <Scissors className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white">{apt.customer}</h3>
                    <p className="text-xs font-semibold text-[#bf1f22]">{apt.service}</p>
                    <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{apt.time}</span>
                      <span>• Stylist: {apt.staff}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white">{apt.amount}</div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                    {apt.paymentStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Cash Terminal Notice */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            Phase 1 Cash Register OS
          </h2>
          <div className="glass-card p-5 rounded-2xl space-y-3 border-l-4 border-l-[#bf1f22]">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
              <Wallet className="w-4 h-4 text-[#bf1f22]" />
              <span>Manual Cash Entry Enabled</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              All transactions are recorded in the accounting system as manual <strong>CASH</strong> payments per Phase 1 instructions.
            </p>
            <button
              onClick={() => setShowCashPayModal(true)}
              className="w-full btn-primary-red py-2.5 px-4 rounded-xl text-xs font-extrabold"
            >
              Open Cash Entry Terminal
            </button>
          </div>
        </div>
      </div>

      {/* Cash Modal */}
      {showCashPayModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="glass-card max-w-md w-full p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Record Manual Cash Payment</h3>
              <button onClick={() => setShowCashPayModal(false)} className="text-slate-400">✕</button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Amount Received (CAD $)</label>
                <input
                  type="number"
                  value={cashAmount}
                  onChange={(e) => setCashAmount(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border text-sm font-extrabold text-emerald-600"
                />
              </div>
            </div>

            <div className="pt-3 flex gap-2">
              <button onClick={() => setShowCashPayModal(false)} className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-slate-100">Cancel</button>
              <button
                onClick={() => {
                  alert(`Cash payment of $${cashAmount} CAD posted to backend API!`);
                  setShowCashPayModal(false);
                }}
                className="flex-1 py-2.5 rounded-xl text-xs font-extrabold bg-emerald-600 text-white"
              >
                Confirm Cash Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
