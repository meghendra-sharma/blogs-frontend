import { headers } from 'next/headers';
import { logger } from './logger';

// Server-side client for the microservices. URLs are read per request, so
// the same build can point at different deployments.
function baseUrl(name) {
  const url = process.env[name];
  if (!url) throw new Error(`${name} environment variable is not set`);
  return url.replace(/\/+$/, '');
}

// Calls a service and logs the outcome with its duration
async function request(service, path) {
  const requestId = (await headers()).get('x-request-id');
  const url = baseUrl(service) + path;
  const start = performance.now();
  const details = () => ({
    requestId,
    url,
    durationMs: Math.round(performance.now() - start),
  });

  try {
    const res = await fetch(url, {
      cache: 'no-store',
      headers: requestId ? { 'x-request-id': requestId } : {},
      signal: AbortSignal.timeout(5000),
    });
    const level = res.status >= 500 ? 'error' : res.status >= 400 ? 'warn' : 'info';
    logger[level]({ ...details(), statusCode: res.status }, 'service call completed');
    return res;
  } catch (err) {
    logger.error({ ...details(), err }, 'service call failed');
    throw err;
  }
}

// Returns null when the service answers 404
async function get(service, path) {
  const res = await request(service, path);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${service}${path} responded with ${res.status}`);
  return res.json();
}

async function getList(service, path) {
  const items = await get(service, path);
  if (!items) throw new Error(`${service}${path} was not found`);
  return items;
}

// Services return image paths relative to themselves. The browser loads them,
// so use the public URL when it differs from the one this server calls.
const withImage = (name, key) => (item) =>
  item && {
    ...item,
    [key]: new URL(
      item[key],
      process.env[`${name}_PUBLIC_URL`] || baseUrl(`${name}_SERVICE_URL`),
    ).href,
  };

const blogImage = withImage('BLOGS', 'image');
const userImage = withImage('USERS', 'avatar');

export const getBlogs = async () =>
  (await getList('BLOGS_SERVICE_URL', '/blogs')).map(blogImage);

export const getBlog = async (id) =>
  blogImage(await get('BLOGS_SERVICE_URL', `/blogs/${id}`));

export const getUsers = async () =>
  (await getList('USERS_SERVICE_URL', '/users')).map(userImage);

export const getUser = async (id) =>
  userImage(await get('USERS_SERVICE_URL', `/users/${id}`));

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });
