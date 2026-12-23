import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow local mobile testing via LAN IP (prevents Next.js blocking dev HMR from phone)
  allowedDevOrigins: [
    'localhost:3000',
    '127.0.0.1:3000',
    '10.*',
    '10.236.32.224',
    '10.236.32.224:3000',
    '192.168.1.*',
    '192.168.1.8',
    '192.168.1.8:3000',
    '192.168.1.3',
    '192.168.1.3:3000',
  ],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http', hostname: '**' },
    ],
  },
  experimental: {
    // Server Actions reject bodies over 1MB by default, which blocked the military-discount ID photo
    // upload. 4mb stays under Vercel's ~4.5 MB request limit.
    serverActions: { bodySizeLimit: '4mb' },
  },
  async redirects() {
    return [
      {
        // apex -> www. lib/indexability.ts's isCanonicalHost() relies on this existing: it
        // deliberately excludes the apex from the canonical-host allowlist on the assumption that
        // a crawler reaching the apex is redirected here before robots.txt/sitemap ever see it.
        // (GoDaddy's own Domain Forwarding already 301s the apex before it reaches Railway; this
        // is a safety net in case that ever lapses.)
        source: '/:path*',
        has: [{ type: 'host', value: 'truesciencelab.com' }],
        destination: 'https://www.truesciencelab.com/:path*',
        permanent: true,
      },
      {
        source: '/calculator',
        destination: '/peptide-calculator',
        permanent: false,
      },
      {
        source: '/calc',
        destination: '/peptide-calculator',
        permanent: false,
      },
      {
        source: '/terms-of-service',
        destination: '/terms-and-conditions',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/terms-and-conditions',
        permanent: true,
      },
      {
        source: '/privacy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/refunds',
        destination: '/refund-policy',
        permanent: true,
      },
      {
        source: '/shipping',
        destination: '/shipping-policy',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        // Applies site-wide, including /pb-console and the API routes.
        source: '/:path*',
        headers: [
          // Prevents this site from being embedded in a hidden/disguised iframe on another
          // site (clickjacking) — no legitimate reason for aminobased.com pages,
          // including the admin panel, to be framed by a third-party origin.
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Stops browsers from MIME-sniffing a response into executing as a different
          // content type than declared (e.g. treating an uploaded image as JS).
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Only send the origin (not the full URL/path/query) as a Referer header to other
          // sites — avoids leaking order IDs, tokens, etc. that might appear in the URL.
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Force HTTPS for a year, including subdomains, once a browser has seen this once.
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          // Explicitly deny access to sensitive browser APIs this site never uses.
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // The order-access token exchange. Its own URL carries the one-time
        // access JWT in `?t=`, so this is the one route that must send NO
        // referrer at all rather than the origin.
        //
        // This has to live here, not in the route handler. A matching entry in
        // this config is applied after the handler runs and replaces what the
        // handler set for the same key, so the handler's
        // `headers.set('Referrer-Policy', 'no-referrer')` never reached the
        // client — the response carried the site-wide
        // `strict-origin-when-cross-origin` instead. Verified against the real
        // HTTP response, not just the in-memory NextResponse.
        //
        // This entry must stay AFTER the site-wide `/:path*` block: for two
        // entries that match the same request and set the same key, the later
        // one wins. Only Referrer-Policy is listed, so every other security
        // header from the block above still applies to this route.
        source: '/order-confirmation/:id/access',
        headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }],
      },
    ]
  },
}

export default withPayload(nextConfig)
