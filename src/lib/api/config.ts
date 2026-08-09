export const isBrowser = typeof window !== 'undefined';

export const AUTH_API_URL = isBrowser 
  ? '/api/auth-proxy' 
  : (process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://3.6.123.11:3302');

export const CORE_API_URL = isBrowser 
  ? '/api/core-proxy' 
  : (process.env.NEXT_PUBLIC_CORE_API_URL || 'http://3.6.123.11:3301');

// Phase 1 Default Tenant & Branch for B Diamond Beauty Salon
export const DEFAULT_TENANT_ID = '550e8400-e29b-41d4-a716-446655440000';
export const DEFAULT_BRANCH_ID = '550e8400-e29b-41d4-a716-446655440002';
export const CLIENT_NAME = 'B Diamond Beauty Salon';
