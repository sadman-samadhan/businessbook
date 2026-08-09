'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Scissors, 
  Users, 
  Receipt, 
  Landmark, 
  Wallet, 
  CreditCard, 
  UserCheck, 
  Palette,
  LogOut
} from 'lucide-react';

const adminNavigationItems = [
  { name: 'Admin Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Appointments', href: '/admin/appointments', icon: CalendarDays, badge: 'Live' },
  { name: 'Services Catalog', href: '/admin/services', icon: Scissors },
  { name: 'Staff Management', href: '/admin/staff', icon: Users },
  { name: 'Invoices & Cash Pay', href: '/admin/invoices', icon: Receipt, highlight: true },
  { name: 'Accounting & Ledger', href: '/admin/accounting', icon: Landmark },
  { name: 'Expenses & Receipts', href: '/admin/expenses', icon: Wallet },
  { name: 'Payroll Records', href: '/admin/payroll', icon: CreditCard },
  { name: 'Customers CRM', href: '/admin/customers', icon: UserCheck },
  { name: 'Theme & Branding', href: '/admin/settings', icon: Palette },
];

export function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const { theme } = useTheme();

  return (
    <aside className="w-64 shrink-0 hidden md:block h-[calc(100vh-4rem)] sticky top-16 glass border-r border-slate-200/80 dark:border-slate-800/80 p-4 overflow-y-auto">
      {/* Section Header */}
      <div className="mb-4 px-2 flex items-center justify-between">
        <p className="text-[11px] uppercase font-extrabold tracking-wider text-slate-400">
          Owner & Admin OS
        </p>
        {theme.logoUrl && (
          <img src={theme.logoUrl} alt="Store Logo" className="w-5 h-5 object-contain rounded-md" />
        )}
      </div>

      {/* Nav List */}
      <nav className="space-y-1">
        {adminNavigationItems.map((item) => {
          const isActive = pathname === item.href || (pathname === '/admin' && item.href === '/admin/dashboard');
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 group ${
                isActive
                  ? 'bg-gradient-to-r from-[#bf1f22] to-[#dc2626] text-white shadow-md shadow-red-900/20'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-red-50/50 dark:hover:bg-slate-800/60 hover:text-[#bf1f22] dark:hover:text-red-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#bf1f22] dark:group-hover:text-red-400'}`} />
                <span>{item.name}</span>
              </div>

              {item.badge && (
                <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md ${isActive ? 'bg-white/20 text-white' : 'bg-red-100 dark:bg-red-950 text-[#bf1f22] dark:text-red-400'}`}>
                  {item.badge}
                </span>
              )}

              {item.highlight && !isActive && (
                <span className="w-2 h-2 rounded-full bg-[#bf1f22] animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Info & Quick Logout */}
      <div className="mt-8 px-2 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 space-y-3">
        <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
          <span>Client: {theme.siteName || 'B Diamond Salon'}</span>
          <span className="text-[#bf1f22] font-bold">Phase 1 Cash Only</span>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-extrabold text-red-600 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}
