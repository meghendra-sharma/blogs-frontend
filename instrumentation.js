// Called by Next.js for every uncaught error while rendering on the server
export async function onRequestError(err, request, context) {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;
  const { logger } = await import('./lib/logger');
  logger.error(
    {
      err,
      requestId: request.headers['x-request-id'],
      method: request.method,
      path: request.path,
      route: context.routePath,
    },
    'page failed',
  );
}
