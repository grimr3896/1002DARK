import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const cookie = request.cookies.get('admin-auth');

  // If trying to access protected dashboard and no cookie, redirect to login
  if (request.nextUrl.pathname.startsWith('/admin/dashboard') && !cookie) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  // If logged in and trying to access login page, redirect to dashboard
  if (request.nextUrl.pathname === '/admin' && cookie) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Match all admin routes except for static files and API routes
  matcher: ['/admin', '/admin/dashboard/:path*'],
};
