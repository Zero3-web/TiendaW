import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Experimental features para mejor performance
  experimental: {
    // Optimización de CSS
    optimizeCss: true,
    // Lazy loading mejorado
    scrollRestoration: true,
    // Mejor manejo de memory
    memoryBasedWorkersCount: true,
  },
  
  // Optimización de imágenes
  images: {
    // Dominios permitidos para imágenes externas
    domains: [
      'images.unsplash.com',
      'via.placeholder.com',
      'picsum.photos',
      'cdn.pixabay.com',
      'images.pexels.com'
    ],
    // Formatos optimizados
    formats: ['image/webp', 'image/avif'],
    // Calidades de imagen
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Lazy loading por defecto
    loader: 'default',
  },

  // Compresión
  compress: true,

  // Configuración de PoweredBy
  poweredByHeader: false,

  // Headers de seguridad y performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Cache estático agresivo
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          // Preload de recursos críticos
          {
            key: 'Link',
            value: '</fonts/inter.woff2>; rel=preload; as=font; type=font/woff2; crossorigin',
          },
          // Security headers
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
      // Cache específico para imágenes
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Cache para assets estáticos
      {
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },

  // Configuración de bundle analyzer en desarrollo
  ...(process.env.ANALYZE === 'true' && {
    webpack: (config: any) => {
      if (process.env.NODE_ENV === 'development') {
        const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer')
        config.plugins.push(
          new BundleAnalyzerPlugin({
            analyzerMode: 'server',
            analyzerPort: 3001,
            openAnalyzer: false,
          })
        )
      }
      return config
    },
  }),

  // Configuración de Webpack para optimización
  webpack: (config, { dev, isServer }) => {
    // Optimizaciones para producción
    if (!dev && !isServer) {
      // Tree shaking mejorado
      config.optimization.usedExports = true
      config.optimization.sideEffects = false
      
      // Chunks más pequeños
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\/]node_modules[\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 10,
          },
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            priority: 5,
            reuseExistingChunk: true,
          },
        },
      }
    }

    // Alias para imports más rápidos
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': require('path').resolve(__dirname, 'src'),
    }

    return config
  },

  // Configuración de TypeScript
  typescript: {
    // Ignora errores de TypeScript en build (solo para desarrollo rápido)
    ignoreBuildErrors: false,
  },

  // ESLint
  eslint: {
    // Solo en desarrollo
    ignoreDuringBuilds: process.env.NODE_ENV === 'production',
  },

  // Output para mejor deployment
  output: 'standalone',
  
  // Configuración de redirects para SEO
  async redirects() {
    return [
      {
        source: '/product',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/shop',
        destination: '/products', 
        permanent: true,
      },
    ]
  },

  // Configuración de rewrites para API
  async rewrites() {
    return [
      {
        source: '/api/health',
        destination: '/api/health',
      },
    ]
  },
};

export default nextConfig;
