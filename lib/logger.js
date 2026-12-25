import pino from 'pino';

// JSON lines on stdout; the hosting platform collects them. Server-side only.
export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  base: { service: 'frontend' },
  timestamp: pino.stdTimeFunctions.isoTime,
});
