import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Set by the Dockerfile; `npm start` needs the regular output
  output: process.env.BUILD_STANDALONE ? 'standalone' : undefined,
  // This folder is a standalone app, whatever lockfiles exist above it
  turbopack: { root: path.resolve(import.meta.dirname) },
};

export default nextConfig;
