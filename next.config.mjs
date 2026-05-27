/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: false,
  async redirects() {
    return [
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
          }
        ]
      }
    ];
  }
};

export default nextConfig;
