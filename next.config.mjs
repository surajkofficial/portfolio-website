/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"]
  },
  async redirects() {
    return [
      {
        source: "/index.html",
        has: [
          {
            type: "host",
            value: "www.surajkchandravanshi.vercel.app"
          }
        ],
        destination: "https://surajkchandravanshi.vercel.app/",
        permanent: true
      },
      {
        source: "/home",
        has: [
          {
            type: "host",
            value: "www.surajkchandravanshi.vercel.app"
          }
        ],
        destination: "https://surajkchandravanshi.vercel.app/",
        permanent: true
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.surajkchandravanshi.vercel.app"
          }
        ],
        destination: "https://surajkchandravanshi.vercel.app/:path*",
        permanent: true
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true
      },
      {
        source: "/home",
        destination: "/",
        permanent: true
      },
      {
        source: "/growth-logs/index.html",
        destination: "/growth-logs",
        permanent: true
      }
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload"
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff"
          },
          {
            key: "X-Frame-Options",
            value: "DENY"
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin"
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
          }
        ]
      }
    ];
  }
};

export default nextConfig;
