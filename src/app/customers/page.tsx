'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { UserCheck, Plus, Search, Mail, Phone, Calendar, Star, ChevronRight } from 'lucide-react';

const customersList = [
  { id: 'cst-1', name: 'Sarah Jenkins', email: 'sarah.j@example.com', phone: '+1 (555) 234-5678', visits: 24, totalSpent: '$1,850.00', tier: 'Gold' },
  { id: 'cst-2', name: 'Michael Vance', email: 'michael.v@example.com', phone: '+1 (555) 345-6789', visits: 8, totalSpent: '$520.00', tier: 'Silver' },
  { id: 'cst-3', name: 'Jessica Alba', email: 'jessica.a@example.com', phone: '+1 (555) 456-7890', visits: 15, totalSpent: '$1,340.00', tier: 'Gold' },
  { id: 'cst-4', name: 'David Beckham', email: 'david.b@example.com', phone: '+1 (555) 567-8901', visits: 5, totalSpent: '$380.00', tier: 'Silver' },
];

export default function CustomersPage() {
  const [showModal, setShowModal] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = customersList.filter(c => c.name.toLowerCase().includes(query.toLowerCase()) || c.email.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Customer CRM Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Client profiles, visit history, loyalty tiers, and contact preferences.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="btn-primary-red px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Customer</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="glass-card p-4 rounded-2xl">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search customer by name or email..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-medium"
          />
        </div>
      </div>

      {/* Customer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((cst) => (
          <div key={cst.id} className="glass-card p-5 rounded-3xl flex items-center justify-between hover:border-[var(--primary)]/50 transition-all">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[var(--primary)] to-rose-400 text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                {cst.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">{cst.name}</h3>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-extrabold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-500" />
                    {cst.tier}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">{cst.email}</p>
                <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
                  <span>{cst.visits} Visits</span>
                  <span>• Spent: {cst.totalSpent}</span>
                </div>
              </div>
            </div>

            <Link
              href="/customer/profile"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[var(--primary)] hover:text-white transition-colors text-slate-500"
            >
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>

      {/* Add Customer Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-card max-w-md w-full p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Add New Customer</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400">✕</button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Customer Full Name</label>
                <input type="text" placeholder="e.g. Amanda Clark" className="w-full px-3 py-2 rounded-xl bg-slate-50 border text-xs" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                <input type="email" placeholder="amanda@example.com" className="w-full px-3 py-2 rounded-xl bg-slate-50 border text-xs" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                <input type="text" placeholder="+1 (555) 000-0000" className="w-full px-3 py-2 rounded-xl bg-slate-50 border text-xs" />
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100">Cancel</button>
              <button onClick={() => { alert('Customer created!'); setShowModal(false); }} className="btn-primary-red px-5 py-2 rounded-xl text-xs font-extrabold">
                Save Customer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
