'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest, setStoredToken, getStoredToken, removeStoredToken } from '@/lib/api/client';
import { DEFAULT_TENANT_ID, DEFAULT_BRANCH_ID } from '@/lib/api/config';

export interface UserProfile {
  id?: number | string;
  name: string;
  userid: string;
  email?: string;
  mobile?: string;
  roleCode?: string;
  roleName?: string;
  role: 'ADMIN' | 'CUSTOMER' | 'STAFF';
}

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  tenantId: string;
  branchId: string;
  login: (userid: string, password: string, targetRole?: 'ADMIN' | 'CUSTOMER') => Promise<void>;
  logout: () => void;
  setUserRole: (role: 'ADMIN' | 'CUSTOMER' | 'STAFF') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [tenantId] = useState(DEFAULT_TENANT_ID);
  const [branchId] = useState(DEFAULT_BRANCH_ID);

  // Restore session on mount
  useEffect(() => {
    const t = getStoredToken();
    const u = localStorage.getItem('user_info');
    if (t && u) {
      setToken(t);
      try { setUser(JSON.parse(u)); } catch { setUser(null); }
    }
    setIsLoading(false);
  }, []);

  const login = async (userid: string, password: string, targetRole: 'ADMIN' | 'CUSTOMER' = 'ADMIN') => {
    setIsLoading(true);
    try {
      const data = await apiRequest<{
        access_token: string;
        refresh_token?: string;
        expires_in?: number;
      }>('/auth/login', {
        method: 'POST',
        isAuthService: true,
        body: JSON.stringify({ userid, password }),
      });

      if (!data.access_token) throw new Error('No access token received.');

      setStoredToken(data.access_token);
      if (data.refresh_token) localStorage.setItem('auth_refresh_token', data.refresh_token);
      setToken(data.access_token);

      // Build profile
      let profile: UserProfile = {
        name: targetRole === 'ADMIN' ? 'B Diamond Business Owner' : userid.split('@')[0],
        userid, email: userid, role: targetRole,
      };

      try {
        const me = await apiRequest<any>('/users/me', { isAuthService: true });
        if (me?.name) profile = { ...me, role: targetRole };
      } catch { /* keep default */ }

      setUser(profile);
      localStorage.setItem('user_info', JSON.stringify(profile));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    removeStoredToken();
    setToken(null);
    setUser(null);
    if (typeof window !== 'undefined') window.location.href = '/login';
  };

  const setUserRole = (role: 'ADMIN' | 'CUSTOMER' | 'STAFF') => {
    if (user) {
      const u = { ...user, role };
      setUser(u);
      localStorage.setItem('user_info', JSON.stringify(u));
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, isLoading, tenantId, branchId, login, logout, setUserRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
