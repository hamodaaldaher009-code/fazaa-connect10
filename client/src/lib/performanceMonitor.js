/**
 * Performance Monitoring Utility
 * Tracks Core Web Vitals and performance metrics
 */

export const performanceMonitor = {
  // Track page load performance
  trackPageLoad: () => {
    if (typeof window !== 'undefined' && window.performance) {
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      const connectTime = perfData.responseEnd - perfData.requestStart;
      const renderTime = perfData.domComplete - perfData.domLoading;
      
      console.log('Performance Metrics:', {
        pageLoadTime: `${pageLoadTime}ms`,
        connectTime: `${connectTime}ms`,
        renderTime: `${renderTime}ms`,
      });
      
      return { pageLoadTime, connectTime, renderTime };
    }
  },

  // Track Core Web Vitals
  trackCoreWebVitals: () => {
    if ('web-vital' in window) {
      const vitals = window['web-vital'];
      console.log('Core Web Vitals:', vitals);
      return vitals;
    }
  },

  // Track resource timing
  trackResourceTiming: () => {
    if (typeof window !== 'undefined' && window.performance) {
      const resources = window.performance.getEntriesByType('resource');
      const summary = {
        totalResources: resources.length,
        totalSize: resources.reduce((sum, r) => sum + (r.transferSize || 0), 0),
        slowestResources: resources
          .sort((a, b) => b.duration - a.duration)
          .slice(0, 5)
          .map(r => ({ name: r.name, duration: r.duration }))
      };
      
      console.log('Resource Timing:', summary);
      return summary;
    }
  },

  // Track memory usage
  trackMemoryUsage: () => {
    if (typeof window !== 'undefined' && window.performance && window.performance.memory) {
      const memory = window.performance.memory;
      console.log('Memory Usage:', {
        usedJSHeapSize: `${(memory.usedJSHeapSize / 1048576).toFixed(2)}MB`,
        totalJSHeapSize: `${(memory.totalJSHeapSize / 1048576).toFixed(2)}MB`,
        jsHeapSizeLimit: `${(memory.jsHeapSizeLimit / 1048576).toFixed(2)}MB`,
      });
      
      return memory;
    }
  },

  // Track navigation timing
  trackNavigationTiming: () => {
    if (typeof window !== 'undefined' && window.performance) {
      const nav = window.performance.getEntriesByType('navigation')[0];
      if (nav) {
        console.log('Navigation Timing:', {
          dns: nav.domainLookupEnd - nav.domainLookupStart,
          tcp: nav.connectEnd - nav.connectStart,
          ttfb: nav.responseStart - nav.requestStart,
          download: nav.responseEnd - nav.responseStart,
          domInteractive: nav.domInteractive - nav.navigationStart,
          domComplete: nav.domComplete - nav.navigationStart,
          loadComplete: nav.loadEventEnd - nav.navigationStart,
        });
        
        return nav;
      }
    }
  },

  // Generate performance report
  generateReport: () => {
    return {
      pageLoad: performanceMonitor.trackPageLoad(),
      resources: performanceMonitor.trackResourceTiming(),
      memory: performanceMonitor.trackMemoryUsage(),
      navigation: performanceMonitor.trackNavigationTiming(),
      timestamp: new Date().toISOString(),
    };
  }
};

// Auto-report on page load
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    setTimeout(() => {
      console.log('=== Performance Report ===');
      console.log(performanceMonitor.generateReport());
    }, 0);
  });
}

export default performanceMonitor;
