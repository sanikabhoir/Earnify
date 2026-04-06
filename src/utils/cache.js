/**
 * IndexedDB Cache Manager
 * Provides persistent caching with TTL support
 * Falls back to memory cache if IndexedDB is unavailable
 */

const DB_NAME = 'SkillToIncomeCache';
const DB_VERSION = 1;
const STORE_NAME = 'cacheStore';

class CacheManager {
  constructor() {
    this.db = null;
    this.memoryCache = new Map(); // Fallback memory cache
    this.initDB();
  }

  /**
   * Initialize IndexedDB connection
   */
  async initDB() {
    if (!window.indexedDB) {
      console.warn('IndexedDB not supported, using memory cache fallback');
      return;
    }

    return new Promise((resolve, reject) => {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => {
        console.warn('IndexedDB failed to open, using memory cache fallback');
        resolve(null);
      };

      request.onsuccess = (event) => {
        this.db = event.target.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'key' });
        }
      };
    });
  }

  /**
   * Get data from cache
   * @param {string} key - Cache key
   * @returns {Promise<any>} Cached data or null if expired/not found
   */
  async get(key) {
    // Try memory cache first
    if (this.memoryCache.has(key)) {
      const cached = this.memoryCache.get(key);
      if (cached.expiresAt > Date.now()) {
        return cached.data;
      }
      this.memoryCache.delete(key);
    }

    // Try IndexedDB if available
    if (!this.db) {
      await this.initDB();
    }

    if (this.db) {
      try {
        return new Promise((resolve) => {
          const transaction = this.db.transaction([STORE_NAME], 'readonly');
          const store = transaction.objectStore(STORE_NAME);
          const request = store.get(key);

          request.onsuccess = () => {
            const result = request.result;
            if (!result) {
              resolve(null);
              return;
            }

            // Check if expired
            if (result.expiresAt && result.expiresAt < Date.now()) {
              this.invalidate(key); // Clean up expired entry
              resolve(null);
              return;
            }

            // Update memory cache
            this.memoryCache.set(key, {
              data: result.data,
              expiresAt: result.expiresAt
            });

            resolve(result.data);
          };

          request.onerror = () => resolve(null);
        });
      } catch (error) {
        console.warn('IndexedDB read error:', error);
        return null;
      }
    }

    return null;
  }

  /**
   * Set data in cache with TTL
   * @param {string} key - Cache key
   * @param {any} data - Data to cache
   * @param {number} ttl - Time to live in milliseconds (default: 1 hour)
   */
  async set(key, data, ttl = 3600000) {
    const expiresAt = Date.now() + ttl;

    // Store in memory cache
    this.memoryCache.set(key, { data, expiresAt });

    // Store in IndexedDB if available
    if (!this.db) {
      await this.initDB();
    }

    if (this.db) {
      try {
        return new Promise((resolve) => {
          const transaction = this.db.transaction([STORE_NAME], 'readwrite');
          const store = transaction.objectStore(STORE_NAME);
          const request = store.put({
            key,
            data,
            expiresAt,
            createdAt: Date.now()
          });

          request.onsuccess = () => resolve(true);
          request.onerror = () => {
            console.warn('IndexedDB write error');
            resolve(false);
          };
        });
      } catch (error) {
        console.warn('IndexedDB write error:', error);
        return false;
      }
    }

    return true;
  }

  /**
   * Invalidate/remove a cache entry
   * @param {string} key - Cache key to remove
   */
  async invalidate(key) {
    // Remove from memory cache
    this.memoryCache.delete(key);

    // Remove from IndexedDB
    if (this.db) {
      try {
        return new Promise((resolve) => {
          const transaction = this.db.transaction([STORE_NAME], 'readwrite');
          const store = transaction.objectStore(STORE_NAME);
          const request = store.delete(key);

          request.onsuccess = () => resolve(true);
          request.onerror = () => resolve(false);
        });
      } catch (error) {
        console.warn('IndexedDB delete error:', error);
        return false;
      }
    }

    return true;
  }

  /**
   * Clear all cache entries matching a pattern
   * @param {string} pattern - String pattern to match (e.g., 'workers:')
   */
  async clear(pattern = null) {
    // Clear memory cache
    if (pattern) {
      for (const key of this.memoryCache.keys()) {
        if (key.includes(pattern)) {
          this.memoryCache.delete(key);
        }
      }
    } else {
      this.memoryCache.clear();
    }

    // Clear IndexedDB
    if (this.db) {
      try {
        return new Promise((resolve) => {
          const transaction = this.db.transaction([STORE_NAME], 'readwrite');
          const store = transaction.objectStore(STORE_NAME);

          if (!pattern) {
            // Clear all
            const request = store.clear();
            request.onsuccess = () => resolve(true);
            request.onerror = () => resolve(false);
          } else {
            // Clear matching pattern
            const request = store.openCursor();
            request.onsuccess = (event) => {
              const cursor = event.target.result;
              if (cursor) {
                if (cursor.key.includes(pattern)) {
                  cursor.delete();
                }
                cursor.continue();
              } else {
                resolve(true);
              }
            };
            request.onerror = () => resolve(false);
          }
        });
      } catch (error) {
        console.warn('IndexedDB clear error:', error);
        return false;
      }
    }

    return true;
  }

  /**
   * Get approximate cache size
   * @returns {Promise<number>} Number of cached items
   */
  async getSize() {
    let size = this.memoryCache.size;

    if (this.db) {
      try {
        const dbSize = await new Promise((resolve) => {
          const transaction = this.db.transaction([STORE_NAME], 'readonly');
          const store = transaction.objectStore(STORE_NAME);
          const request = store.count();

          request.onsuccess = () => resolve(request.result);
          request.onerror = () => resolve(0);
        });
        size = Math.max(size, dbSize);
      } catch (error) {
        console.warn('IndexedDB count error:', error);
      }
    }

    return size;
  }

  /**
   * Clean up expired entries
   */
  async cleanupExpired() {
    // Clean memory cache
    for (const [key, value] of this.memoryCache.entries()) {
      if (value.expiresAt < Date.now()) {
        this.memoryCache.delete(key);
      }
    }

    // Clean IndexedDB
    if (this.db) {
      try {
        return new Promise((resolve) => {
          const transaction = this.db.transaction([STORE_NAME], 'readwrite');
          const store = transaction.objectStore(STORE_NAME);
          const request = store.openCursor();

          request.onsuccess = (event) => {
            const cursor = event.target.result;
            if (cursor) {
              const record = cursor.value;
              if (record.expiresAt && record.expiresAt < Date.now()) {
                cursor.delete();
              }
              cursor.continue();
            } else {
              resolve(true);
            }
          };

          request.onerror = () => resolve(false);
        });
      } catch (error) {
        console.warn('IndexedDB cleanup error:', error);
        return false;
      }
    }

    return true;
  }
}

// Create singleton instance
const cacheManager = new CacheManager();

// Run cleanup periodically (every 30 minutes)
if (typeof window !== 'undefined') {
  setInterval(() => {
    cacheManager.cleanupExpired();
  }, 30 * 60 * 1000);
}

export default cacheManager;

// Helper functions for common cache operations
export const getCachedWorkers = (skillId, city) =>
  cacheManager.get(`workers:${skillId}:${city || 'all'}`);

export const setCachedWorkers = (skillId, city, workers, ttl = 3600000) =>
  cacheManager.set(`workers:${skillId}:${city || 'all'}`, workers, ttl);

export const getCachedUserProfile = (userId) =>
  cacheManager.get(`profile:${userId}`);

export const setCachedUserProfile = (userId, profile, ttl = 86400000) =>
  cacheManager.set(`profile:${userId}`, profile, ttl);

export const invalidateWorkerCache = (skillId = null) =>
  cacheManager.clear(skillId ? `workers:${skillId}` : 'workers:');
