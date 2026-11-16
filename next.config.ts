import type { NextConfig } from 'next';

const isProduction = process.env.NODE_ENV === 'production';

const isFirebaseHosting =
  Boolean(process.env.FIREBASE_CONFIG) ||
  Boolean(process.env.GCLOUD_PROJECT) ||
  process.env.NEXT_IMAGE_UNOPTIMIZED === 'true';

const serverPackages = [
  'firebase-admin',
  'firebase-admin/app',
  'firebase-admin/firestore',
  'firebase-admin/auth',
  'firebase-admin/storage',
  'nodemailer',
];

function buildCsp(frameAncestors: "'none'" | "'self'") {
  return [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://apis.google.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https://firebasestorage.googleapis.com https://*.firebasestorage.app https://*.tile.openstreetmap.org https://tile.openstreetmap.org",
    "connect-src 'self' https://*.googleapis.com https://*.firebaseio.com https://firebasestorage.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com wss://*.firebaseio.com",
    "frame-src 'self' https://*.firebaseapp.com https://accounts.google.com",
    `frame-ancestors ${frameAncestors}`,
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

const hstsHeader = isProduction
  ? [
      {
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload',
      },
    ]
  : [];

/** Public pages: allow same-origin iframe (admin theme preview embeds /). */
const publicSecurityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Content-Security-Policy', value: buildCsp("'self'") },
  ...hstsHeader,
];

/** Admin must not be embeddable elsewhere. */
const adminSecurityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Content-Security-Policy', value: buildCsp("'none'") },
  ...hstsHeader,
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ['firebase-admin', 'nodemailer'],
  webpack: (config, { isServer }) => {
    if (isServer) {
      const existing = config.externals;
      config.externals = [
        ...(Array.isArray(existing) ? existing : existing ? [existing] : []),
        ...serverPackages,
      ];
    }
    return config;
  },
  images: {
    unoptimized: isProduction || isFirebaseHosting,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.firebasestorage.app',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/admin',
        headers: adminSecurityHeaders,
      },
      {
        source: '/admin/:path*',
        headers: adminSecurityHeaders,
      },
      {
        source: '/:path*',
        headers: publicSecurityHeaders,
      },
    ];
  },
};

export default nextConfig;
