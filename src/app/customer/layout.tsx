'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Scissors, LogOut, Calendar, User, Sparkles } from 'lucide-react';

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login?role=customer');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-xs font-bold text-[#bf1f22] animate-pulse">Loading Customer Portal...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      {/* Customer Header */}
      <header className="sticky top-0 z-40 w-full glass border-b border-slate-200/80 dark:border-slate-800/80 px-6 h-16 flex items-center justify-between shadow-xs">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#bf1f22] to-[#ef4444] text-white flex items-center justify-center font-bold shadow-md shadow-red-900/20">
            <Scissors className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1 font-extrabold text-sm tracking-tight leading-none">
              B DIAMOND <span className="text-[#bf1f22]">BEAUTY</span>
            </div>
            <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400">Customer Portal</span>
          </div>
        </Link>

        <div className="flex items-center gap-4 text-xs font-bold">
          <Link href="/customer/profile" className="hover:text-[#bf1f22] transition-colors">Profile</Link>
          <Link href="/customer/book" className="hover:text-[#bf1f22] transition-colors">Book Appointment</Link>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800" />

          <button
            onClick={logout}
            className="flex items-center gap-1.5 text-red-600 font-bold hover:bg-red-50 dark:hover:bg-red-950/40 px-3 py-1.5 rounded-xl transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
