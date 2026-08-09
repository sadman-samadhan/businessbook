'use client';

import React from 'react';
import { Landmark, DollarSign, TrendingUp, TrendingDown, BookOpen, Plus, Sparkles } from 'lucide-react';

const accounts = [
  { id: '1010', name: 'Cash Register Till (Downtown)', category: 'ASSET', balance: '$3,450.00' },
  { id: '1020', name: 'Main Operating Bank Account', category: 'ASSET', balance: '$28,900.00' },
  { id: '4010', name: 'Salon Service Revenue', category: 'REVENUE', balance: '$18,450.00' },
  { id: '5010', name: 'Stylist Commission & Payroll', category: 'EXPENSE', balance: '$8,200.00' },
  { id: '5020', name: 'Salon Supplies & Hair Products', category: 'EXPENSE', balance: '$1,350.00' },
];

export default function AccountingPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            General Ledger & Chart of Accounts
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Real-time accounting ledger, trial balance, and journal entries for B Diamond Salon.
          </p>
        </div>

        <button
          onClick={() => alert('Creating Manual Journal Entry...')}
          className="btn-primary-red px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Journal Entry</span>
        </button>
      </div>

      {/* Trial Balance KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl">
          <span className="text-xs font-bold text-slate-500">Total Cash Assets</span>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">$32,350.00 CAD</p>
          <p className="text-[11px] text-emerald-600 font-bold mt-1">Balanced with Trial Balance</p>
        </div>

        <div className="glass-card p-5 rounded-2xl">
          <span className="text-xs font-bold text-slate-500">Total Service Revenue</span>
          <p className="text-2xl font-extrabold text-emerald-600 mt-2">$18,450.00 CAD</p>
          <p className="text-[11px] text-slate-400 font-medium mt-1">Cash entries included</p>
        </div>

        <div className="glass-card p-5 rounded-2xl">
          <span className="text-xs font-bold text-slate-500">Operating Expenses</span>
          <p className="text-2xl font-extrabold text-red-600 mt-2">$9,550.00 CAD</p>
          <p className="text-[11px] text-slate-400 font-medium mt-1">Payroll & supplies</p>
        </div>
      </div>

      {/* Accounts List */}
      <div className="glass-card rounded-3xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
        <div className="p-4 bg-slate-50/80 dark:bg-slate-800/80 flex items-center justify-between text-xs font-extrabold text-slate-500 uppercase tracking-wider">
          <span>Account Code & Name</span>
          <span>Category & Balance</span>
        </div>

        {accounts.map((acc) => (
          <div key={acc.id} className="p-4 flex items-center justify-between hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center font-bold text-xs shrink-0">
                {acc.id}
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">{acc.name}</h3>
                <span className="text-[10px] font-bold text-slate-400">GL Code: #{acc.id}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">{acc.balance} CAD</span>
              <div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                  {acc.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
