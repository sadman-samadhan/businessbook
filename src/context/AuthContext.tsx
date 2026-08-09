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

  useEffect(() => {
    const existingToken = getStoredToken();
    const storedUser = localStorage.getItem('user_info');

    if (existingToken && storedUser) {
      setToken(existingToken);
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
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

      if (data.access_token) {
        setStoredToken(data.access_token);
        if (data.refresh_token) {
          localStorage.setItem('auth_refresh_token', data.refresh_token);
        }
        setToken(data.access_token);

        let userProfile: UserProfile = {
          name: targetRole === 'ADMIN' ? 'B Diamond Business Owner' : 'Sarah Jenkins',
          userid: userid,
          email: userid,
          role: targetRole,
        };

        try {
          const resUser = await apiRequest<UserProfile>('/users/me', { isAuthService: true });
          if (resUser && resUser.name) {
            userProfile = {
              ...resUser,
              role: targetRole,
            };
          }
        } catch {
          // Keep default profile
        }

        setUser(userProfile);
        localStorage.setItem('user_info', JSON.stringify(userProfile));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    removeStoredToken();
    setToken(null);
    setUser(null);
    router.push('/login');
  };

  const setUserRole = (role: 'ADMIN' | 'CUSTOMER' | 'STAFF') => {
    if (user) {
      const updated = { ...user, role };
      setUser(updated);
      localStorage.setItem('user_info', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        isLoading,
        tenantId,
        branchId,
        login,
        logout,
        setUserRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
