// Cloud Synchronization Service with Supabase
import { supabase } from './supabaseClient.js';

const SYNC_KEY_STORAGE = 'pt_sync_key';
const LAST_SYNC_TIME_STORAGE = 'pt_last_sync_time';

class SyncService {
  constructor() {
    this.syncKey = localStorage.getItem(SYNC_KEY_STORAGE) || '';
    this.debounceTimer = null;
    this.isSyncing = false;
    this.listeners = new Set();
  }

  isConfigured() {
    return !!supabase && !!this.syncKey && this.syncKey.trim().length > 0;
  }

  getSyncKey() {
    return this.syncKey;
  }

  setSyncKey(key) {
    this.syncKey = (key || '').trim();
    if (this.syncKey) {
      localStorage.setItem(SYNC_KEY_STORAGE, this.syncKey);
    } else {
      localStorage.removeItem(SYNC_KEY_STORAGE);
    }
    this.notify();
  }

  generateRandomKey() {
    const letters = 'abcdefghjkmnpqrstuvwxyz23456789';
    let code = 'sync-';
    for (let i = 0; i < 6; i++) {
      code += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    return code;
  }

  getLastSyncTime() {
    return localStorage.getItem(LAST_SYNC_TIME_STORAGE) || null;
  }

  setLastSyncTime(isoString) {
    localStorage.setItem(LAST_SYNC_TIME_STORAGE, isoString);
    this.notify();
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify() {
    this.listeners.forEach(cb => {
      try {
        cb({
          configured: this.isConfigured(),
          syncKey: this.syncKey,
          lastSync: this.getLastSyncTime(),
          isSyncing: this.isSyncing
        });
      } catch (e) {
        console.error('Sync listener error', e);
      }
    });
  }

  /**
   * Push data payload to Supabase cloud table tracker_sync
   */
  async pushData(payload) {
    if (!supabase || !this.syncKey) {
      return { success: false, error: 'Supabase client or Sync Key missing' };
    }

    try {
      this.isSyncing = true;
      this.notify();

      const timestamp = new Date().toISOString();
      const { error } = await supabase
        .from('tracker_sync')
        .upsert({
          sync_key: this.syncKey,
          data: payload,
          updated_at: timestamp
        });

      if (error) throw error;

      this.setLastSyncTime(timestamp);
      return { success: true, timestamp };
    } catch (err) {
      console.error('Supabase push error:', err);
      return { success: false, error: err.message || 'Push failed' };
    } finally {
      this.isSyncing = false;
      this.notify();
    }
  }

  /**
   * Pull data from Supabase for a given sync key
   */
  async pullData(customKey = null) {
    const key = customKey || this.syncKey;
    if (!supabase || !key) {
      return { success: false, error: 'Supabase client or Sync Key missing' };
    }

    try {
      this.isSyncing = true;
      this.notify();

      const { data, error } = await supabase
        .from('tracker_sync')
        .select('data, updated_at')
        .eq('sync_key', key)
        .maybeSingle();

      if (error) throw error;
      if (!data) {
        return { success: false, error: 'No data found for this sync key' };
      }

      this.setLastSyncTime(data.updated_at || new Date().toISOString());
      return { success: true, data: data.data, updatedAt: data.updated_at };
    } catch (err) {
      console.error('Supabase pull error:', err);
      return { success: false, error: err.message || 'Pull failed' };
    } finally {
      this.isSyncing = false;
      this.notify();
    }
  }

  hasPendingPush() {
    return !!this.debounceTimer;
  }

  cancelPendingPush() {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
  }

  /**
   * Immediately flush any pending auto-sync without waiting for debounce timer
   */
  async flushPendingPush(getDataCallback) {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    if (this.isConfigured() && getDataCallback) {
      try {
        const payload = getDataCallback();
        return await this.pushData(payload);
      } catch (e) {
        console.error('Error during flushPendingPush:', e);
      }
    }
    return { success: false };
  }

  /**
   * Schedule debounced auto-sync to avoid sending bursts during rapid drags or typing
   */
  queueAutoSync(getDataCallback, delayMs = 1500) {
    if (!this.isConfigured()) return;

    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    this.debounceTimer = setTimeout(async () => {
      this.debounceTimer = null;
      try {
        const payload = getDataCallback();
        await this.pushData(payload);
      } catch (e) {
        console.error('Auto-sync execution error:', e);
      }
    }, delayMs);
  }
}

export const syncService = new SyncService();
