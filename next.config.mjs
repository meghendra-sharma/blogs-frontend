import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // This folder is a standalone app, whatever lockfiles exist above it
  turbopack: { root: path.resolve(import.meta.dirname) },
};

export default nextConfig;
