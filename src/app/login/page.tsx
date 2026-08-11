'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Scissors, Lock, User, ArrowRight, Building2, UserCheck } from 'lucide-react';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const [selectedRole, setSelectedRole] = useState<'ADMIN' | 'CUSTOMER'>('ADMIN');
  const [userid, setUserid] = useState('admin@system.com');
  const [password, setPassword] = useState('123456789');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'customer') {
      setSelectedRole('CUSTOMER');
      setUserid('sarah.j@example.com');
    } else {
      setSelectedRole('ADMIN');
      setUserid('admin@system.com');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      await login(userid, password, selectedRole);
      router.push(selectedRole === 'CUSTOMER' ? '/customer/profile' : '/admin/dashboard');
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed. Please check credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-sm w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 rounded-2xl shadow-lg">
      {/* Brand */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--primary)] text-white shadow-sm mb-3">
          <Scissors className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          B DIAMOND <span className="text-[var(--primary)]">BEAUTY</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">Sign in to access your portal</p>
      </div>

      {/* Role Picker */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-5">
        <button
          type="button"
          onClick={() => { setSelectedRole('ADMIN'); setUserid('admin@system.com'); }}
          className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${selectedRole === 'ADMIN'
              ? 'bg-[var(--primary)] text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          Business Owner
        </button>
        <button
          type="button"
          onClick={() => { setSelectedRole('CUSTOMER'); setUserid('sarah.j@example.com'); }}
          className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${selectedRole === 'CUSTOMER'
              ? 'bg-[var(--primary)] text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          Customer
        </button>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/30 text-xs font-medium text-red-600 dark:text-red-400">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
            {selectedRole === 'ADMIN' ? 'Admin User ID' : 'Customer Email'}
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              required
              value={userid}
              onChange={(e) => setUserid(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[var(--primary)] focus:border-[var(--primary)]"
              placeholder={selectedRole === 'ADMIN' ? 'admin@system.com' : 'sarah.j@example.com'}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[var(--primary)] focus:border-[var(--primary)]"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary-red py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSubmitting ? 'Signing in...' : (
            <>Login as {selectedRole === 'ADMIN' ? 'Business Owner' : 'Customer'} <ArrowRight className="w-4 h-4" /></>
          )}
        </button>
      </form>

      <p className="mt-5 text-center text-[11px] text-slate-400">
        Connected to Auth Service (port 3302)
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
      <Suspense fallback={<div className="text-xs text-slate-500">Loading...</div>}>
        <LoginContent />
      </Suspense>
    </div>
  );
}
