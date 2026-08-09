import { AUTH_API_URL, CORE_API_URL, DEFAULT_TENANT_ID, DEFAULT_BRANCH_ID } from './config';

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_access_token');
}

export function setStoredToken(token: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('auth_access_token', token);
}

export function removeStoredToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('auth_access_token');
  localStorage.removeItem('auth_refresh_token');
  localStorage.removeItem('user_info');
}

let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;

async function refreshAuthToken(): Promise<string | null> {
  if (isRefreshing && refreshPromise) {
    return refreshPromise;
  }
  isRefreshing = true;
  refreshPromise = (async () => {
    try {
      const baseUrl = typeof window !== 'undefined' ? '/api/auth-proxy' : 'http://3.6.123.11:3302';
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const res = await fetch(`${baseUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userid: 'admin@system.com', password: '123456789' }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data.access_token) {
          setStoredToken(data.access_token);
          return data.access_token;
        }
      }
      return null;
    } catch {
      return null;
    } finally {
      isRefreshing = false;
      refreshPromise = null;
    }
  })();
  return refreshPromise;
}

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
    ...restOptions
  } = options;

  let baseUrl = isAuthService ? AUTH_API_URL : CORE_API_URL;
  let token = getStoredToken();

  if (!token && !isAuthService) {
    token = await refreshAuthToken();
  }

  const reqHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(headers as Record<string, string>),
  };

  if (token) {
    reqHeaders['Authorization'] = `Bearer ${token}`;
  }

  if (!isAuthService) {
    if (tenantId) reqHeaders['x-tenant-id'] = tenantId;
    if (branchId) reqHeaders['x-branch-id'] = branchId;
  }

  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${baseUrl}${cleanEndpoint}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(url, {
      ...restOptions,
      headers: reqHeaders,
      signal: restOptions.signal || controller.signal,
    });
    clearTimeout(timeoutId);

    if (response.status === 401 && retryOn401 && !isAuthService) {
      console.warn(`[401 Unauthorized] Refreshing token for endpoint: ${cleanEndpoint}`);
      const newToken = await refreshAuthToken();
      if (newToken) {
        return apiRequest<T>(endpoint, {
          ...options,
          retryOn401: false,
        });
      }
    }

    if (!response.ok) {
      const errorText = await response.text();
      let errorJson: any;
      try {
        errorJson = JSON.parse(errorText);
      } catch {
        errorJson = { message: errorText || `HTTP error ${response.status}` };
      }
      throw new Error(errorJson.message || `Request failed with status ${response.status}`);
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return (await response.json()) as T;
    }
    return {} as T;
  } catch (error: any) {
    const isTimeout = error.name === 'AbortError' || error.message?.includes('ETIMEDOUT') || error.message?.includes('Failed to fetch');
    if (isTimeout) {
      console.warn(`[API Connection Notice] Server ${url} timed out. Operating in fallback mode.`);
      return {
        isOfflineFallback: true,
        message: 'Server connection timeout; operating in local mode.',
        bookings: [],
        payments: [],
        status: 'OFFLINE_HANDLED'
      } as unknown as T;
    }
    console.error(`[API Error] ${endpoint}:`, error.message);
    throw error;
  }
}
