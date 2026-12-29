/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development';

const baseCspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://open.spotify.com${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  `connect-src 'self' blob:${isDev ? ' ws: wss:' : ''}`,
  "frame-src 'self' https://open.spotify.com",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
];

const baseSecurityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: baseCspDirectives.join('; '),
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
];

const httpsOnlyHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [...baseCspDirectives, 'upgrade-insecure-requests'].join('; '),
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: baseSecurityHeaders,
      },
      {
        source: '/(.*)',
        has: [{ type: 'header', key: 'x-forwarded-proto', value: 'https' }],
        missing: [{ type: 'host', value: '(localhost|127\\.0\\.0\\.1)(:\\d+)?' }],
        headers: httpsOnlyHeaders,
      },
    ];
  },
};

module.exports = nextConfig;
