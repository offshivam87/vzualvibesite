/** @type {import('next').NextConfig} */
const year = 60 * 60 * 24 * 365

const nextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // images, logos and fonts in /public rarely change: let browsers keep them for a week,
        // and serve a stale copy while they check for a new one
        source: "/:path*.(jpg|jpeg|png|webp|avif|svg|ico|ttf|woff2)",
        headers: [{ key: "Cache-Control", value: `public, max-age=604800, stale-while-revalidate=${year}` }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ]
  },
}

export default nextConfig
