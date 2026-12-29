import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    // Reuse the artwork and fonts across case studies and language changes.
    // The filenames are stable, so updates should reach returning readers soon.
    return ['/art/:name.svg', '/fonts/:name.woff', '/icon.svg'].map((source) => ({
      source,
      headers: [{ key: 'Cache-Control', value: 'public, max-age=3600' }],
    }));
  },
  async redirects() {
    // Search engines may have cached the former next-sitemap index.
    return [{ source: '/sitemap-0.xml', destination: '/sitemap.xml', permanent: true }];
  },
};

export default nextConfig;
