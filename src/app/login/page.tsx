'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Scissors, Lock, User, ArrowRight, CheckCircle2, Building2, UserCheck } from 'lucide-react';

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
      if (selectedRole === 'CUSTOMER') {
        router.push('/customer/profile');
      } else {
        router.push('/admin/dashboard');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed. Please check credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md w-full glass-card p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden">
      <div className="absolute -top-16 -right-16 w-32 h-32 bg-red-500/20 rounded-full blur-2xl pointer-events-none" />

      {/* Brand Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#bf1f22] to-[#ef4444] text-white shadow-lg shadow-red-900/30 mb-3">
          <Scissors className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          B DIAMOND <span className="gradient-text-red">BEAUTY</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Sign in to access your portal
        </p>
      </div>

      {/* Role Options */}
      <div className="grid grid-cols-2 gap-2.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl mb-6">
        <button
          type="button"
          onClick={() => {
            setSelectedRole('ADMIN');
            setUserid('admin@system.com');
          }}
          className={`py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 ${
            selectedRole === 'ADMIN'
              ? 'bg-gradient-to-r from-[#bf1f22] to-[#dc2626] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Business Owner</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setSelectedRole('CUSTOMER');
            setUserid('sarah.j@example.com');
          }}
          className={`py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 ${
            selectedRole === 'CUSTOMER'
              ? 'bg-gradient-to-r from-[#bf1f22] to-[#dc2626] text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>Customer</span>
        </button>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/40 text-xs font-semibold text-red-600 dark:text-red-400">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            {selectedRole === 'ADMIN' ? 'Owner / Admin User ID' : 'Customer Email'}
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              required
              value={userid}
              onChange={(e) => setUserid(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#bf1f22]/30 focus:border-[#bf1f22]"
              placeholder={selectedRole === 'ADMIN' ? 'admin@system.com' : 'sarah.j@example.com'}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#bf1f22]/30 focus:border-[#bf1f22]"
              placeholder="••••••••"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary-red py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Signing in to API...</span>
            ) : (
              <>
                <span>Login as {selectedRole === 'ADMIN' ? 'Business Owner' : 'Customer'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-center">
        <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          <span>Connected to Auth Service API (port 3302)</span>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
      <Suspense fallback={<div className="text-xs font-bold text-[#bf1f22]">Loading Login Portal...</div>}>
        <LoginContent />
      </Suspense>
    </div>
  );
}
