'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import {
  LayoutDashboard, CalendarDays, Scissors, Users, Receipt,
  Landmark, Wallet, CreditCard, UserCheck, Palette, LogOut
} from 'lucide-react';

const nav = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Appointments', href: '/admin/appointments', icon: CalendarDays },
  { name: 'Services', href: '/admin/services', icon: Scissors },
  { name: 'Staff', href: '/admin/staff', icon: Users },
  { name: 'Invoices', href: '/admin/invoices', icon: Receipt },
  { name: 'Accounting', href: '/admin/accounting', icon: Landmark },
  { name: 'Expenses', href: '/admin/expenses', icon: Wallet },
  { name: 'Payroll', href: '/admin/payroll', icon: CreditCard },
  { name: 'Customers', href: '/admin/customers', icon: UserCheck },
  { name: 'Settings', href: '/admin/settings', icon: Palette },
];

export function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const { theme } = useTheme();

  return (
    <aside className="w-56 shrink-0 hidden md:flex flex-col h-[calc(100vh-4rem)] sticky top-16 bg-[var(--sidebar-bg)] dark:bg-slate-900/50 border-r border-slate-200 dark:border-slate-800 py-4 px-3 overflow-y-auto">
      <p className="px-3 text-[10px] uppercase font-semibold tracking-wider text-slate-400 mb-3">
        Navigation
      </p>

      <nav className="space-y-0.5 flex-1">
        {nav.map((item) => {
          const active = pathname === item.href || (pathname === '/admin' && item.href === '/admin/dashboard');
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${active
                  ? 'bg-red-50 dark:bg-red-950/30 text-[var(--primary)] font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-[var(--primary)]' : 'text-slate-400'}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 px-1">
        <div className="flex items-center justify-between text-[10px] text-slate-400">
          <span>{theme.siteName || 'B Diamond Salon'}</span>
          <span className="text-[var(--primary)] font-semibold">Phase 1</span>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}
