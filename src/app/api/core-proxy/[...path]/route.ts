import { NextRequest, NextResponse } from 'next/server';

const CORE_BACKEND = 'http://3.6.123.11:3301';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const targetPath = '/' + path.join('/');
  const searchParams = request.nextUrl.search;
  const url = `${CORE_BACKEND}${targetPath}${searchParams}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const authHeader = request.headers.get('Authorization');
  if (authHeader) headers['Authorization'] = authHeader;

  const tenantHeader = request.headers.get('x-tenant-id');
  if (tenantHeader) headers['x-tenant-id'] = tenantHeader;

  const branchHeader = request.headers.get('x-branch-id');
  if (branchHeader) headers['x-branch-id'] = branchHeader;

  try {
    const res = await fetch(url, { method: 'GET', headers });
    const data = await res.text();
    return new NextResponse(data, {
      status: res.status,
      headers: { 'Content-Type': res.headers.get('content-type') || 'application/json' },
    });
  } catch (err: any) {
    return NextResponse.json({ message: err.message || 'Core proxy error' }, { status: 502 });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const targetPath = '/' + path.join('/');
  const searchParams = request.nextUrl.search;
  const url = `${CORE_BACKEND}${targetPath}${searchParams}`;

  const body = await request.text();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const authHeader = request.headers.get('Authorization');
  if (authHeader) headers['Authorization'] = authHeader;

  const tenantHeader = request.headers.get('x-tenant-id');
  if (tenantHeader) headers['x-tenant-id'] = tenantHeader;

  const branchHeader = request.headers.get('x-branch-id');
  if (branchHeader) headers['x-branch-id'] = branchHeader;

  try {
    const res = await fetch(url, { method: 'POST', headers, body });
    const data = await res.text();
    return new NextResponse(data, {
      status: res.status,
      headers: { 'Content-Type': res.headers.get('content-type') || 'application/json' },
    });
  } catch (err: any) {
    return NextResponse.json({ message: err.message || 'Core proxy error' }, { status: 502 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const targetPath = '/' + path.join('/');
  const searchParams = request.nextUrl.search;
  const url = `${CORE_BACKEND}${targetPath}${searchParams}`;

  const body = await request.text();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const authHeader = request.headers.get('Authorization');
  if (authHeader) headers['Authorization'] = authHeader;

  const tenantHeader = request.headers.get('x-tenant-id');
  if (tenantHeader) headers['x-tenant-id'] = tenantHeader;

  const branchHeader = request.headers.get('x-branch-id');
  if (branchHeader) headers['x-branch-id'] = branchHeader;

  try {
    const res = await fetch(url, { method: 'PUT', headers, body });
    const data = await res.text();
    return new NextResponse(data, {
      status: res.status,
      headers: { 'Content-Type': res.headers.get('content-type') || 'application/json' },
    });
  } catch (err: any) {
    return NextResponse.json({ message: err.message || 'Core proxy error' }, { status: 502 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const targetPath = '/' + path.join('/');
  const searchParams = request.nextUrl.search;
  const url = `${CORE_BACKEND}${targetPath}${searchParams}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const authHeader = request.headers.get('Authorization');
  if (authHeader) headers['Authorization'] = authHeader;

  const tenantHeader = request.headers.get('x-tenant-id');
  if (tenantHeader) headers['x-tenant-id'] = tenantHeader;

  const branchHeader = request.headers.get('x-branch-id');
  if (branchHeader) headers['x-branch-id'] = branchHeader;

  try {
    const res = await fetch(url, { method: 'DELETE', headers });
    const data = await res.text();
    return new NextResponse(data, {
      status: res.status,
      headers: { 'Content-Type': res.headers.get('content-type') || 'application/json' },
    });
  } catch (err: any) {
    return NextResponse.json({ message: err.message || 'Core proxy error' }, { status: 502 });
  }
}
