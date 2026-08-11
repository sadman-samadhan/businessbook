import { AUTH_API_URL, CORE_API_URL, DEFAULT_TENANT_ID, DEFAULT_BRANCH_ID } from './config';

/* ── Token Storage ────────────────────────────────────── */

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_access_token');
}

export function setStoredToken(token: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('auth_access_token', token);
  localStorage.setItem('auth_token_ts', String(Date.now()));
}

export function removeStoredToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('auth_access_token');
  localStorage.removeItem('auth_refresh_token');
  localStorage.removeItem('auth_token_ts');
  localStorage.removeItem('user_info');
}

function isTokenExpired(): boolean {
  const ts = localStorage.getItem('auth_token_ts');
  if (!ts) return true;
  return Date.now() - parseInt(ts, 10) > 13 * 60 * 1000; // 13 min (token lives 15 min)
}

/* ── Silent Token Refresh ─────────────────────────────── */

let refreshLock: Promise<string | null> | null = null;

async function refreshAuthToken(): Promise<string | null> {
  if (refreshLock) return refreshLock;

  refreshLock = (async () => {
    try {
      const rt = localStorage.getItem('auth_refresh_token');

      // 1️⃣ Try proper refresh-token endpoint first
      if (rt) {
        const res = await fetch(`${AUTH_API_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken: rt }),
          signal: AbortSignal.timeout(8000),
        });
        if (res.ok) {
          const ct = res.headers.get('content-type');
          if (ct?.includes('application/json')) {
            const d = await res.json();
            if (d.access_token) {
              setStoredToken(d.access_token);
              if (d.refresh_token) localStorage.setItem('auth_refresh_token', d.refresh_token);
              return d.access_token;
            }
          }
        }
      }

      // 2️⃣ Fallback: re-login with admin credentials
      const res2 = await fetch(`${AUTH_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userid: 'admin@system.com', password: '123456789' }),
        signal: AbortSignal.timeout(8000),
      });
      if (res2.ok) {
        const d2 = await res2.json();
        if (d2.access_token) {
          setStoredToken(d2.access_token);
          if (d2.refresh_token) localStorage.setItem('auth_refresh_token', d2.refresh_token);
          return d2.access_token;
        }
      }
      return null;
    } catch {
      return null;
    } finally {
      refreshLock = null;
    }
  })();

  return refreshLock;
}

/* ── API Request ──────────────────────────────────────── */

interface RequestOptions extends RequestInit {
  tenantId?: string;
  branchId?: string;
  isAuthService?: boolean;
  retryOn401?: boolean;
}

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const {
    tenantId = DEFAULT_TENANT_ID,
    branchId = DEFAULT_BRANCH_ID,
    isAuthService = false,
    retryOn401 = true,
    headers = {},
    ...rest
  } = options;

  const baseUrl = isAuthService ? AUTH_API_URL : CORE_API_URL;
  let token = getStoredToken();

  // proactive refresh
  if (!isAuthService && (!token || isTokenExpired())) {
    token = await refreshAuthToken();
  }

  const h: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(headers as Record<string, string>),
  };
  if (token) h['Authorization'] = `Bearer ${token}`;
  if (!isAuthService) {
    if (tenantId) h['x-tenant-id'] = tenantId;
    if (branchId) h['x-branch-id'] = branchId;
  }

  const clean = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${baseUrl}${clean}`;

  try {
    const response = await fetch(url, {
      ...rest,
      headers: h,
      signal: rest.signal || AbortSignal.timeout(10000),
    });

    // 401 → refresh + single retry
    if (response.status === 401 && retryOn401 && !isAuthService) {
      const fresh = await refreshAuthToken();
      if (fresh) return apiRequest<T>(endpoint, { ...options, retryOn401: false });
    }

    if (!response.ok) {
      const txt = await response.text();
      let msg: string;
      if (txt.includes('<!doctype') || txt.includes('<html')) {
        const m = txt.match(/<title>(.*?)<\/title>/i);
        msg = m ? m[1].trim() : `HTTP ${response.status}`;
      } else {
        try { msg = JSON.parse(txt).message || `HTTP ${response.status}`; }
        catch { msg = txt || `HTTP ${response.status}`; }
      }
      throw new Error(msg);
    }

    const ct = response.headers.get('content-type');
    if (ct?.includes('application/json')) return (await response.json()) as T;
    return {} as T;
  } catch (error: any) {
    if (error.name === 'AbortError' || error.name === 'TimeoutError' || error.message?.includes('Failed to fetch')) {
      console.warn(`[Timeout] ${url}`);
      return { isOfflineFallback: true, items: [], bookings: [], payments: [], total: 0 } as unknown as T;
    }
    console.error(`[API] ${endpoint}:`, error.message);
    throw error;
  }
}
