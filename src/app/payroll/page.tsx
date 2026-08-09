'use client';

import React, { useState } from 'react';
import { CreditCard, Plus, DollarSign, CheckCircle2, Calendar } from 'lucide-react';

const payrollList = [
  { id: 'PAY-2026-08', staff: 'Elena Rostova', period: 'Aug 01 - Aug 31, 2026', baseSalary: '$3,500.00', bonus: '$450.00', deductions: '$120.00', netPay: '$3,830.00', status: 'PAID' },
  { id: 'PAY-2026-08B', staff: 'Sophia Martinez', period: 'Aug 01 - Aug 31, 2026', baseSalary: '$3,200.00', bonus: '$300.00', deductions: '$100.00', netPay: '$3,400.00', status: 'DRAFT' },
  { id: 'PAY-2026-08C', staff: 'James Carter', period: 'Aug 01 - Aug 31, 2026', baseSalary: '$2,800.00', bonus: '$250.00', deductions: '$80.00', netPay: '$2,970.00', status: 'DRAFT' },
];

export default function PayrollPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Staff Payroll Records
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Calculate base salary, bonuses, commission, and process staff payroll disbursements.
          </p>
        </div>

        <button
          onClick={() => alert('Generating new monthly payroll run...')}
          className="btn-primary-red px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Run Monthly Payroll</span>
        </button>
      </div>

      {/* Payroll List */}
      <div className="glass-card rounded-3xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
        {payrollList.map((pay) => (
          <div key={pay.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 transition-colors">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">{pay.staff}</span>
                <span className="text-[11px] text-slate-400">• {pay.id}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Period: {pay.period}</span>
              </p>
              <div className="flex gap-3 text-[11px] text-slate-400 mt-1">
                <span>Base: {pay.baseSalary}</span>
                <span>Bonus: {pay.bonus}</span>
                <span>Deductions: {pay.deductions}</span>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
              <div className="text-right">
                <span className="text-sm font-extrabold text-emerald-600">{pay.netPay} Net</span>
                <div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${pay.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-700'}`}>
                    {pay.status}
                  </span>
                </div>
              </div>

              {pay.status === 'DRAFT' && (
                <button
                  onClick={() => alert(`Processing payroll payment for ${pay.staff}`)}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-600 text-white hover:bg-emerald-700 transition-all shadow-xs"
                >
                  Pay Payroll
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
