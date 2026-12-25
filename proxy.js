import { NextResponse } from 'next/server';
import { logger } from '@/lib/logger';

// Gives every page request an id, which lib/api.js forwards to the services
export function proxy(request) {
  const requestId = crypto.randomUUID();
  const headers = new Headers(request.headers);
  headers.set('x-request-id', requestId);

  logger.info(
    { requestId, method: request.method, path: request.nextUrl.pathname },
    'page requested',
  );

  const response = NextResponse.next({ request: { headers } });
  response.headers.set('x-request-id', requestId);
  return response;
}

export const config = {
  matcher: ['/((?!_next/|favicon.ico).*)'],
};
