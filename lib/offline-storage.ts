// Offline storage utilities for PWA functionality

const OFFLINE_DB_NAME = 'CalorieTrackerOffline';
const OFFLINE_DB_VERSION = 1;

interface OfflineMeal {
  id: string;
  name: string;
  calories: number;
  protein?: number;
  date: string;
  created_at: string;
  synced: boolean;
  pendingSync?: boolean;
}

interface OfflineWorkout {
  id: string;
  type: string;
  category?: string;
  duration: number;
  calories_burned: number;
  date: string;
  created_at: string;
  sets?: number;
  reps?: number;
  met?: number;
  custom_calories?: boolean;
  synced: boolean;
  pendingSync?: boolean;
}

class OfflineStorage {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(OFFLINE_DB_NAME, OFFLINE_DB_VERSION);

      request.onerror = () => {
        reject(request.error);
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Create meals store
        if (!db.objectStoreNames.contains('meals')) {
          const mealStore = db.createObjectStore('meals', { keyPath: 'id' });
          mealStore.createIndex('date', 'date', { unique: false });
          mealStore.createIndex('synced', 'synced', { unique: false });
        }

        // Create workouts store
        if (!db.objectStoreNames.contains('workouts')) {
          const workoutStore = db.createObjectStore('workouts', { keyPath: 'id' });
          workoutStore.createIndex('date', 'date', { unique: false });
          workoutStore.createIndex('synced', 'synced', { unique: false });
        }
      };
    });
  }

  async saveMeal(meal: OfflineMeal): Promise<void> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['meals'], 'readwrite');
      const store = transaction.objectStore('meals');
      
      const request = store.put({
        ...meal,
        synced: false,
        pendingSync: true
      });

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async saveWorkout(workout: OfflineWorkout): Promise<void> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['workouts'], 'readwrite');
      const store = transaction.objectStore('workouts');
      
      const request = store.put({
        ...workout,
        synced: false,
        pendingSync: true
      });

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getMeals(date?: string): Promise<OfflineMeal[]> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['meals'], 'readonly');
      const store = transaction.objectStore('meals');
      
      let request: IDBRequest;
      if (date) {
        request = store.index('date').getAll(date);
      } else {
        request = store.getAll();
      }

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getWorkouts(date?: string): Promise<OfflineWorkout[]> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['workouts'], 'readonly');
      const store = transaction.objectStore('workouts');
      
      let request: IDBRequest;
      if (date) {
        request = store.index('date').getAll(date);
      } else {
        request = store.getAll();
      }

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getPendingMeals(): Promise<OfflineMeal[]> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['meals'], 'readonly');
      const store = transaction.objectStore('meals');
      const request = store.index('synced').getAll(IDBKeyRange.only(false));

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getPendingWorkouts(): Promise<OfflineWorkout[]> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['workouts'], 'readonly');
      const store = transaction.objectStore('workouts');
      const request = store.index('synced').getAll(IDBKeyRange.only(false));

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async markAsSynced(type: 'meals' | 'workouts', id: string): Promise<void> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([type], 'readwrite');
      const store = transaction.objectStore(type);
      
      const getRequest = store.get(id);
      getRequest.onsuccess = () => {
        const item = getRequest.result;
        if (item) {
          item.synced = true;
          item.pendingSync = false;
          const updateRequest = store.put(item);
          updateRequest.onsuccess = () => resolve();
          updateRequest.onerror = () => reject(updateRequest.error);
        } else {
          resolve();
        }
      };
      getRequest.onerror = () => reject(getRequest.error);
    });
  }

  async clearSyncedData(): Promise<void> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['meals', 'workouts'], 'readwrite');
      
      const mealStore = transaction.objectStore('meals');
      const workoutStore = transaction.objectStore('workouts');
      
      const mealRequest = mealStore.index('synced').openCursor(IDBKeyRange.only(false));
      const workoutRequest = workoutStore.index('synced').openCursor(IDBKeyRange.only(false));
      
      let completed = 0;
      const total = 2;
      
      mealRequest.onsuccess = (event) => {
        const cursor = (event.target as IDBRequest).result;
        if (cursor) {
          cursor.delete();
          cursor.continue();
        } else {
          completed++;
          if (completed === total) resolve();
        }
      };
      
      workoutRequest.onsuccess = (event) => {
        const cursor = (event.target as IDBRequest).result;
        if (cursor) {
          cursor.delete();
          cursor.continue();
        } else {
          completed++;
          if (completed === total) resolve();
        }
      };
      
      mealRequest.onerror = () => reject(mealRequest.error);
      workoutRequest.onerror = () => reject(workoutRequest.error);
    });
  }
}

export const offlineStorage = new OfflineStorage();

// Utility functions for offline detection and sync
export const isOnline = (): boolean => {
  return navigator.onLine;
};

export const requestSync = (tag: string): void => {
  if ('serviceWorker' in navigator && 'sync' in window.ServiceWorker.prototype) {
    (window.ServiceWorker.prototype as any).sync.register(tag);
  }
};

export const showOfflineNotification = (title: string, body: string): void => {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      body,
      icon: '/icons/icon-192x192.png',
      badge: '/icons/icon-72x72.png',
      tag: 'offline-sync'
    });
  }
};
