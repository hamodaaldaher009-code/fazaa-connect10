/**
 * Vite Performance Optimization Configuration
 * Implements code splitting, lazy loading, and caching strategies
 */

export const performanceConfig = {
  // Build optimization
  build: {
    // Code splitting strategy
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-ui': ['@radix-ui/react-dialog', '@radix-ui/react-popover', '@radix-ui/react-select'],
          'vendor-firebase': ['firebase/app', 'firebase/auth', 'firebase/database', 'firebase/firestore'],
          'vendor-utils': ['framer-motion', 'lucide-react', 'clsx', 'tailwind-merge'],
          // Feature chunks
          'feature-home': ['./src/pages/Home.jsx'],
          'feature-auth': ['./src/pages/Login.jsx', './src/pages/Register.jsx', './src/pages/ForgotPassword.jsx'],
          'feature-card': ['./src/pages/CardRequest.jsx', './src/pages/Payment.jsx', './src/pages/OtpVerify.jsx'],
          'feature-admin': ['./src/pages/AdminDashboard.jsx'],
        }
      }
    },
    // Minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
      format: {
        comments: false,
      }
    },
    // CSS code splitting
    cssCodeSplit: true,
    // Source maps only in development
    sourcemap: false,
    // Chunk size warnings
    chunkSizeWarningLimit: 500,
    // Report compressed size
    reportCompressedSize: true,
  },

  // Server optimization
  server: {
    // Enable compression
    middlewareMode: false,
    // Cache control headers
    headers: {
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
    }
  },

  // Optimization hints
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'firebase/app',
      'firebase/auth',
      'firebase/firestore',
      'framer-motion',
      'lucide-react',
    ],
    exclude: ['@vite/client', '@vite/env'],
  }
};

export default performanceConfig;
