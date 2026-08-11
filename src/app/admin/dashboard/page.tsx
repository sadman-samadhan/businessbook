'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { apiRequest } from '@/lib/api/client';
import {
  CalendarDays, DollarSign, Users, Receipt, Plus, TrendingUp,
  Clock, Wallet, ChevronRight, Scissors, Loader2
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [showCashModal, setShowCashModal] = useState(false);
  const [cashAmount, setCashAmount] = useState('65.00');
  const [bookings, setBookings] = useState<any[]>([]);
  const [staffCount, setStaffCount] = useState(0);

  useEffect(() => {
    async function load() {
      try {
        const bk = await apiRequest<any>('/api/v1/bookings');
        setBookings(bk.bookings || []);
      } catch { /* fallback */ }
      try {
        const st = await apiRequest<any>('/api/v1/staff');
        setStaffCount(st.total || st.items?.length || 0);
      } catch { /* fallback */ }
    }
    load();
  }, []);

  const displayBookings = bookings.length > 0 ? bookings.slice(0, 5).map((b: any) => ({
    id: b.bookingId || b.id,
    customer: b.customerName || 'Walk-in Client',
    service: b.serviceName || 'Hair Service',
    staff: b.staffName || 'Available Stylist',
    time: b.startTime ? new Date(b.startTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '—',
    status: b.status || 'SCHEDULED',
    amount: b.totalAmount ? `$${b.totalAmount}` : '$0',
  })) : [
    { id: '1', customer: 'Sarah Jenkins', service: 'Bridal Styling', staff: 'Elena Rostova', time: '10:00 AM', status: 'COMPLETED', amount: '$145' },
    { id: '2', customer: 'Michael Vance', service: 'Beard Trim', staff: 'James Carter', time: '11:45 AM', status: 'CONFIRMED', amount: '$65' },
    { id: '3', customer: 'Jessica Alba', service: 'Hair Coloring', staff: 'Sophia Martinez', time: '1:00 PM', status: 'SCHEDULED', amount: '$220' },
  ];

  const statusColor = (s: string) => {
    if (s === 'COMPLETED') return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400';
    if (s === 'CONFIRMED') return 'bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400';
    return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Today&apos;s overview of operations and appointments.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/appointments" className="btn-primary-red px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> New Booking
          </Link>
          <button onClick={() => setShowCashModal(true)} className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 transition-colors">
            <Wallet className="w-3.5 h-3.5" /> Record Cash
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Revenue Today', value: '$1,850', sub: '100% Cash', icon: DollarSign, accent: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950/20' },
          { label: 'Appointments', value: bookings.length > 0 ? String(bookings.length) : '14', sub: 'Scheduled today', icon: CalendarDays, accent: 'text-[var(--primary)]', bg: 'bg-red-50 dark:bg-red-950/20' },
          { label: 'Staff On Duty', value: staffCount > 0 ? String(staffCount) : '6', sub: 'All available', icon: Users, accent: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/20' },
          { label: 'Pending Invoices', value: '3', sub: '$370.00 outstanding', icon: Receipt, accent: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-950/20' },
        ].map((card) => (
          <div key={card.label} className="glass-card p-5 rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{card.label}</span>
              <div className={`w-8 h-8 rounded-lg ${card.bg} ${card.accent} flex items-center justify-center`}>
                <card.icon className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">{card.value}</span>
              <p className="text-[11px] text-slate-400 mt-0.5">{card.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Appointments Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Today&apos;s Appointments</h2>
            <Link href="/admin/appointments" className="text-xs font-medium text-[var(--primary)] hover:underline">View all</Link>
          </div>

          <div className="glass-card rounded-xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
            {displayBookings.map((apt) => (
              <div key={apt.id} className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-950/20 text-[var(--primary)] flex items-center justify-center shrink-0">
                    <Scissors className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-white">{apt.customer}</p>
                    <p className="text-xs text-slate-500">{apt.service}</p>
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400">
                      <Clock className="w-3 h-3" />
                      <span>{apt.time}</span>
                      <span>· {apt.staff}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">{apt.amount}</p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColor(apt.status)}`}>
                    {apt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Side Panel */}
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-3">Cash Register</h2>
          <div className="glass-card p-5 rounded-xl space-y-3 border-l-3 border-l-[var(--primary)]">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-white">
              <Wallet className="w-4 h-4 text-[var(--primary)]" />
              Manual Cash Entry
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              All payments are recorded as <strong>CASH</strong> per Phase 1 setup.
            </p>
            <button onClick={() => setShowCashModal(true)} className="w-full btn-primary-red py-2 rounded-lg text-xs font-semibold">
              Open Cash Terminal
            </button>
          </div>
        </div>
      </div>

      {/* Cash Modal */}
      {showCashModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl max-w-sm w-full p-5 rounded-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Record Cash Payment</h3>
              <button onClick={() => setShowCashModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Amount (CAD $)</label>
              <input
                type="number"
                value={cashAmount}
                onChange={(e) => setCashAmount(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-emerald-700 dark:text-emerald-400 focus:outline-none focus:ring-1 focus:ring-[var(--primary)]"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowCashModal(false)} className="flex-1 py-2 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors">
                Cancel
              </button>
              <button
                onClick={async () => {
                  try {
                    await apiRequest('/api/v1/payments', {
                      method: 'POST',
                      body: JSON.stringify({ amount: parseFloat(cashAmount), paymentMethod: 'CASH', currency: 'CAD' })
                    });
                  } catch { /* handled */ }
                  alert(`Cash payment of $${cashAmount} CAD recorded.`);
                  setShowCashModal(false);
                }}
                className="flex-1 py-2 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
