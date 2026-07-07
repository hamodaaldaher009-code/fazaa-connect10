/**
 * Caching Strategy Utility
 * Implements efficient caching for Firebase data and API responses
 */

const CACHE_KEYS = {
  APPS: 'fazaa_apps_cache',
  BENEFITS: 'fazaa_benefits_cache',
  TIERS: 'fazaa_tiers_cache',
  USER_DATA: 'fazaa_user_cache',
};

const CACHE_DURATION = {
  SHORT: 5 * 60 * 1000,      // 5 minutes
  MEDIUM: 30 * 60 * 1000,    // 30 minutes
  LONG: 24 * 60 * 60 * 1000, // 24 hours
};

export const cacheStrategy = {
  // Set cache with expiration
  set: (key, data, duration = CACHE_DURATION.MEDIUM) => {
    try {
      const cacheData = {
        data,
        timestamp: Date.now(),
        expires: Date.now() + duration,
      };
      localStorage.setItem(key, JSON.stringify(cacheData));
      return true;
    } catch (error) {
      console.error('Cache set error:', error);
      return false;
    }
  },

  // Get cache if not expired
  get: (key) => {
    try {
      const cached = localStorage.getItem(key);
      if (!cached) return null;

      const { data, expires } = JSON.parse(cached);
      
      // Check if cache has expired
      if (Date.now() > expires) {
        localStorage.removeItem(key);
        return null;
      }

      return data;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  },

  // Clear specific cache
  clear: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Cache clear error:', error);
      return false;
    }
  },

  // Clear all caches
  clearAll: () => {
    try {
      Object.values(CACHE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Clear all cache error:', error);
      return false;
    }
  },

  // Cache applications data
  cacheApps: (apps) => {
    return cacheStrategy.set(CACHE_KEYS.APPS, apps, CACHE_DURATION.MEDIUM);
  },

  // Get cached applications
  getApps: () => {
    return cacheStrategy.get(CACHE_KEYS.APPS);
  },

  // Cache benefits data
  cacheBenefits: (benefits) => {
    return cacheStrategy.set(CACHE_KEYS.BENEFITS, benefits, CACHE_DURATION.LONG);
  },

  // Get cached benefits
  getBenefits: () => {
    return cacheStrategy.get(CACHE_KEYS.BENEFITS);
  },

  // Cache membership tiers
  cacheTiers: (tiers) => {
    return cacheStrategy.set(CACHE_KEYS.TIERS, tiers, CACHE_DURATION.LONG);
  },

  // Get cached tiers
  getTiers: () => {
    return cacheStrategy.get(CACHE_KEYS.TIERS);
  },

  // Cache user data
  cacheUserData: (userData) => {
    return cacheStrategy.set(CACHE_KEYS.USER_DATA, userData, CACHE_DURATION.SHORT);
  },

  // Get cached user data
  getUserData: () => {
    return cacheStrategy.get(CACHE_KEYS.USER_DATA);
  },

  // Get cache info
  getCacheInfo: () => {
    const info = {};
    Object.entries(CACHE_KEYS).forEach(([name, key]) => {
      const cached = localStorage.getItem(key);
      if (cached) {
        try {
          const { timestamp, expires } = JSON.parse(cached);
          info[name] = {
            cached: true,
            age: Date.now() - timestamp,
            expiresIn: Math.max(0, expires - Date.now()),
          };
        } catch {
          info[name] = { cached: false };
        }
      } else {
        info[name] = { cached: false };
      }
    });
    return info;
  },
};

export default cacheStrategy;
