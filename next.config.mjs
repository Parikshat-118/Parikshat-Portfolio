const buildForWorker = process.env.NODE_ENV === 'production' && process.env.VERCEL !== '1'

const nextConfig = {
  output: buildForWorker ? 'export' : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingRoot: import.meta.dirname,
}

export default nextConfig
