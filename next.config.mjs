import { readdirSync } from 'node:fs';

// Read at build time, so nothing touches the disk on Vercel at runtime.
const TRACKS = readdirSync(new URL('./public/ambient', import.meta.url)).filter((f) => f.endsWith('.mp3')).sort((a, b) => parseInt(a) - parseInt(b)).map((f) => f.slice(0, -4));

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { TRACKS: JSON.stringify(TRACKS) },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
