'use client';

import React, { useState } from 'react';
import { Wallet, Plus, FileText, CheckCircle2, XCircle, Clock } from 'lucide-react';

const expenseCategories = ['Office & Salon Supplies', 'Travel & Taxi', 'Marketing & Ads', 'Utilities'];

const expensesList = [
  { id: 'EXP-101', staff: 'Elena Rostova', category: 'Office & Salon Supplies', description: 'Hair dyes and styling foil supplies', amount: '$320.00', date: '2026-08-08', status: 'APPROVED' },
  { id: 'EXP-102', staff: 'James Carter', category: 'Travel & Taxi', description: 'Taxi fare to beauty product distributor', amount: '$45.50', date: '2026-08-07', status: 'PENDING' },
];

export default function ExpensesPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Business Expenses & Receipts
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Track salon expenses, staff reimbursements, and receipt attachments.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="btn-primary-red px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Record Expense</span>
        </button>
      </div>

      {/* Expenses Table */}
      <div className="glass-card rounded-3xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
        {expensesList.map((exp) => (
          <div key={exp.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 transition-colors">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">{exp.id}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-[var(--primary)]">{exp.category}</span>
              </div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">{exp.description}</p>
              <span className="text-[11px] text-slate-400">By: {exp.staff} • {exp.date}</span>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <div className="text-right">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">{exp.amount} CAD</span>
                <div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${exp.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    {exp.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Expense Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-card max-w-md w-full p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Record New Expense</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400">✕</button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Expense Description</label>
                <input type="text" placeholder="e.g. Towel laundry & detergent" className="w-full px-3 py-2 rounded-xl bg-slate-50 border text-xs" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Amount (CAD $)</label>
                <input type="number" placeholder="50.00" className="w-full px-3 py-2 rounded-xl bg-slate-50 border text-xs" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                <select className="w-full px-3 py-2 rounded-xl bg-slate-50 border text-xs">
                  {expenseCategories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100">Cancel</button>
              <button onClick={() => { alert('Expense submitted!'); setShowModal(false); }} className="btn-primary-red px-5 py-2 rounded-xl text-xs font-extrabold">
                Save Expense
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
