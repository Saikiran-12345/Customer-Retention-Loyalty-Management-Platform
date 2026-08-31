/**
 * Centralized Local Storage Engine with JSON serialization and reactive subscriber events
 */

type StorageChangeListener = (key: string, newValue: any) => void;

class StorageService {
  private listeners: Map<string, Set<StorageChangeListener>> = new Map();

  /**
   * Safe getter for local storage JSON item
   */
  getItem<T>(key: string, defaultValue: T): T {
    try {
      const stored = localStorage.getItem(key);
      if (stored === null || stored === undefined) {
        return defaultValue;
      }
      return JSON.parse(stored) as T;
    } catch (error) {
      console.error(`Error reading key "${key}" from localStorage:`, error);
      return defaultValue;
    }
  }

  /**
   * Safe setter for local storage JSON item
   */
  setItem<T>(key: string, value: T): boolean {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
      this.notifyListeners(key, value);
      return true;
    } catch (error) {
      console.error(`Error saving key "${key}" to localStorage:`, error);
      return false;
    }
  }

  /**
   * Remove item from localStorage
   */
  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
      this.notifyListeners(key, null);
    } catch (error) {
      console.error(`Error removing key "${key}" from localStorage:`, error);
    }
  }

  /**
   * Clear all storage items
   */
  clearAll(): void {
    try {
      localStorage.clear();
      this.listeners.forEach((listeners, key) => {
        listeners.forEach(cb => cb(key, null));
      });
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }

  /**
   * Subscribe to changes for a specific key
   */
  subscribe(key: string, callback: StorageChangeListener): () => void {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, new Set());
    }
    this.listeners.get(key)!.add(callback);

    return () => {
      const set = this.listeners.get(key);
      if (set) {
        set.delete(callback);
        if (set.size === 0) {
          this.listeners.delete(key);
        }
      }
    };
  }

  private notifyListeners(key: string, value: any): void {
    const set = this.listeners.get(key);
    if (set) {
      set.forEach(callback => callback(key, value));
    }
  }
}

export const storageService = new StorageService();
