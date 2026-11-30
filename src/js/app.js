// Main Application Coordinator & View Router
import { state } from './state.js';
import { calculateActivityStats } from './utils/dateUtils.js';
import { icons } from './icons.js';
import { modalManager } from './components/modal.js';
import { renderDashboard } from './components/dashboard.js';
import { renderTasksView, openTaskFormModal } from './components/tasksView.js';
import { renderTimetableView } from './components/timetableView.js';
import { renderActivityView, openActivityFormModal } from './components/activityView.js';
import { renderRoadmapsView } from './components/roadmapsView.js';
import { syncService } from '../lib/syncService.js';

let currentView = 'dashboard';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize modal & toast system
  modalManager.init();

  // 2. Render initial state & streak badge
  updateGlobalStreakBadge();

  // 3. Setup Navigation Tabs
  setupNavigation();

  // 4. Setup Global Header Actions (Backup / Demo Data / Quick Add)
  setupHeaderActions();

  // 5. Initial View Render
  switchView('dashboard');

  // 6. Subscribe to Central State Changes
  state.subscribe(() => {
    updateGlobalStreakBadge();
    refreshActiveView();
  });

  // 7. Register Service Worker for PWA capabilities
  registerServiceWorker();
});

function registerServiceWorker() {
  if ('serviceWorker' in navigator && (window.location.protocol.startsWith('http') || window.location.protocol === 'https:')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').then(reg => {
        // SW registered
      }).catch(err => {
        // Optional/graceful fallback
      });
    });
  }
}

function updateGlobalStreakBadge() {
  const badgeEl = document.getElementById('globalStreakBadge');
  if (!badgeEl) return;
  const stats = calculateActivityStats(state.activities, state.tasks);
  badgeEl.innerHTML = `
    <span class="streak-flame">${icons.flame}</span>
    <span>${stats.currentStreak} Day Streak</span>
  `;
}

function setupNavigation() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetView = tab.dataset.view;
      if (targetView) {
        switchView(targetView);
      }
    });
  });

  const brand = document.getElementById('brandLogo');
  if (brand) {
    brand.addEventListener('click', () => {
      switchView('dashboard');
    });
  }
}

function scrollTabIntoView(tab) {
  if (!tab) return;
  const navContainer = tab.closest('.nav-tabs');
  if (!navContainer) return;

  // Only scroll if container is horizontally scrollable
  if (navContainer.scrollWidth > navContainer.clientWidth) {
    const tabLeft = tab.offsetLeft;
    const tabWidth = tab.offsetWidth;
    const containerWidth = navContainer.clientWidth;
    const scrollTarget = tabLeft - (containerWidth / 2) + (tabWidth / 2);
    navContainer.scrollTo({
      left: Math.max(0, scrollTarget),
      behavior: 'smooth'
    });
  }
}

export function switchView(viewName) {
  currentView = viewName;

  // Update nav tabs active state
  document.querySelectorAll('.nav-tab').forEach(tab => {
    if (tab.dataset.view === viewName) {
      tab.classList.add('active');
      scrollTabIntoView(tab);
    } else {
      tab.classList.remove('active');
    }
  });

  // Hide all sections and show active
  document.querySelectorAll('.view-section').forEach(section => {
    section.classList.remove('active');
  });

  const activeContainer = document.getElementById(`view-${viewName}`);
  if (activeContainer) {
    activeContainer.classList.add('active');
    renderActiveView(viewName, activeContainer);
  }
}

function renderActiveView(viewName, container) {
  if (viewName === 'dashboard') {
    renderDashboard(container);
  } else if (viewName === 'tasks') {
    renderTasksView(container);
  } else if (viewName === 'timetables') {
    renderTimetableView(container);
  } else if (viewName === 'activity') {
    renderActivityView(container);
  } else if (viewName === 'roadmaps') {
    renderRoadmapsView(container);
  }
}

function refreshActiveView() {
  const activeContainer = document.getElementById(`view-${currentView}`);
  if (activeContainer) {
    renderActiveView(currentView, activeContainer);
  }
}

function setupHeaderActions() {
  // Global + Task Button
  const headerNewTaskBtn = document.getElementById('headerNewTaskBtn');
  if (headerNewTaskBtn) {
    headerNewTaskBtn.addEventListener('click', () => openTaskFormModal());
  }

  // Global + Log Activity Button
  const headerLogActivityBtn = document.getElementById('headerLogActivityBtn');
  if (headerLogActivityBtn) {
    headerLogActivityBtn.addEventListener('click', () => openActivityFormModal());
  }

  // Data Management Modal (Backup / Restore / Reset / Demo Data)
  const dataSettingsBtn = document.getElementById('dataSettingsBtn');
  if (dataSettingsBtn) {
    dataSettingsBtn.addEventListener('click', openDataSettingsModal);
  }
}

function openDataSettingsModal() {
  const isSyncConfigured = syncService.isConfigured();
  const currentKey = syncService.getSyncKey();
  const lastSync = syncService.getLastSyncTime();

  modalManager.openModal({
    title: 'Data & Cloud Sync Management',
    bodyHtml: `
      <div style="display: flex; flex-direction: column; gap: 1.25rem;">
        
        <!-- Cloud Sync (Supabase) Card -->
        <div style="background: rgba(15, 23, 42, 0.7); border: 1px solid var(--border-medium); border-radius: var(--radius-lg); padding: 1.1rem; display: flex; flex-direction: column; gap: 0.85rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="font-size: 1.2rem;">☁️</span>
              <h4 style="font-size: 0.95rem; font-weight: 700; color: #FFFFFF; margin: 0;">
                Phone & Cloud Sync (Supabase)
              </h4>
            </div>
            <span class="badge" id="syncStatusBadge" style="background: ${isSyncConfigured ? 'var(--accent-emerald-light)' : 'rgba(148, 163, 184, 0.15)'}; color: ${isSyncConfigured ? 'var(--accent-emerald)' : 'var(--text-muted)'}; font-size: 0.75rem;">
              ${isSyncConfigured ? '● Connected' : '○ Not Connected'}
            </span>
          </div>

          <p style="font-size: 0.825rem; color: var(--text-secondary); margin: 0; line-height: 1.4;">
            Sync your tracker in real-time between your laptop and phone using a shared <strong>Sync Key</strong>.
          </p>

          <div style="display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;">
            <input type="text" id="syncKeyInput" class="form-input" style="flex: 1; min-width: 160px; font-family: monospace; font-size: 0.875rem;" placeholder="e.g. sathish-tracker-2026" value="${currentKey}">
            <button class="btn btn-secondary btn-sm" id="generateSyncKeyBtn" title="Generate random key">
              Generate
            </button>
            <button class="btn btn-primary btn-sm" id="saveSyncKeyBtn">
              ${isSyncConfigured ? 'Update Key' : 'Connect & Sync'}
            </button>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
            <button class="btn btn-secondary btn-sm" id="pushCloudBtn" ${!isSyncConfigured ? 'disabled' : ''}>
              ${icons.upload} Upload Laptop Data
            </button>
            <button class="btn btn-secondary btn-sm" id="pullCloudBtn" ${!isSyncConfigured ? 'disabled' : ''}>
              ${icons.download} Download from Cloud
            </button>
          </div>

          ${lastSync ? `<span style="font-size: 0.72rem; color: var(--text-muted);">Last cloud sync: ${new Date(lastSync).toLocaleString()}</span>` : ''}

          <div style="background: rgba(30, 41, 59, 0.6); border-radius: var(--radius-sm); padding: 0.5rem 0.75rem; border-left: 3px solid var(--accent-primary);">
            <span style="font-size: 0.75rem; color: var(--text-secondary); display: block; line-height: 1.4;">
              📱 <strong>To sync on your Phone:</strong> Open your deployed Vercel site on your phone $\rightarrow$ Settings $\rightarrow$ enter this same Sync Key $\rightarrow$ tap <strong>Connect & Sync</strong>!
            </span>
          </div>
        </div>

        <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">
          Your tracker data is always saved in your local storage first. You can also export/import manual JSON files anytime.
        </p>

        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
          <h4 style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">
            Manual File Backup & Recovery
          </h4>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
            <button class="btn btn-secondary" id="exportDataBtn">
              ${icons.download} Export JSON Backup
            </button>
            <label class="btn btn-secondary" style="cursor: pointer; margin: 0;">
              ${icons.upload} Import JSON Backup
              <input type="file" id="importFileInput" accept=".json" style="display: none;">
            </label>
          </div>
          <button class="btn btn-secondary btn-sm" id="restoreBackupBtn" style="width: 100%;">
            ${icons.refresh} Restore Tasks from Recent Auto-Backup
          </button>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.75rem; border-top: 1px solid var(--border-subtle); padding-top: 1rem;">
          <h4 style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">
            Sample Data & Reset
          </h4>
          <div style="display: flex; gap: 0.75rem;">
            <button class="btn btn-primary" id="loadSampleDataBtn" style="flex: 1;">
              ${icons.refresh} Load Sample Dataset
            </button>
            <button class="btn btn-danger" id="resetAllDataBtn">
              ${icons.trash} Reset All Data
            </button>
          </div>
          <span class="form-hint">Loading sample data populates realistic academic timetables, career timetables, tasks, and 45 days of heatmap activity.</span>
        </div>
      </div>
    `,
    onOpen: (container) => {
      // Cloud Sync Key Handlers
      const syncKeyInput = container.querySelector('#syncKeyInput');
      const saveSyncKeyBtn = container.querySelector('#saveSyncKeyBtn');
      const generateSyncKeyBtn = container.querySelector('#generateSyncKeyBtn');
      const pushCloudBtn = container.querySelector('#pushCloudBtn');
      const pullCloudBtn = container.querySelector('#pullCloudBtn');

      if (generateSyncKeyBtn) {
        generateSyncKeyBtn.addEventListener('click', () => {
          syncKeyInput.value = syncService.generateRandomKey();
        });
      }

      if (saveSyncKeyBtn) {
        saveSyncKeyBtn.addEventListener('click', async () => {
          const key = (syncKeyInput.value || '').trim();
          if (!key) {
            syncService.setSyncKey('');
            modalManager.showToast('Sync key cleared', 'info');
            openDataSettingsModal();
            return;
          }

          syncService.setSyncKey(key);
          saveSyncKeyBtn.disabled = true;
          saveSyncKeyBtn.textContent = 'Syncing...';

          // Initial sync: push laptop data if cloud is empty, or sync newer
          const syncRes = await state.syncWithCloud();
          if (syncRes.success) {
            modalManager.showToast(`Cloud connected & synchronized! Key: "${key}"`, 'success');
          } else {
            modalManager.showToast(`Sync warning: ${syncRes.error || 'Check network'}`, 'warning');
          }
          openDataSettingsModal();
        });
      }

      if (pushCloudBtn) {
        pushCloudBtn.addEventListener('click', async () => {
          pushCloudBtn.disabled = true;
          pushCloudBtn.textContent = 'Uploading...';
          const res = await syncService.pushData(state.serializeState());
          if (res.success) {
            modalManager.showToast('All local data backed up to Supabase Cloud!', 'success');
          } else {
            modalManager.showToast(`Upload failed: ${res.error}`, 'error');
          }
          pushCloudBtn.disabled = false;
          pushCloudBtn.textContent = 'Upload Laptop Data';
        });
      }

      if (pullCloudBtn) {
        pullCloudBtn.addEventListener('click', async () => {
          pullCloudBtn.disabled = true;
          pullCloudBtn.textContent = 'Downloading...';
          const res = await syncService.pullData();
          if (res.success && res.data) {
            state.loadSerializedState(res.data);
            modalManager.showToast('Successfully downloaded latest data from Cloud!', 'success');
          } else {
            modalManager.showToast(`Download failed: ${res.error}`, 'error');
          }
          pullCloudBtn.disabled = false;
          pullCloudBtn.textContent = 'Download from Cloud';
        });
      }

      // Restore from Auto-Backup
      const restoreBackupBtn = container.querySelector('#restoreBackupBtn');
      if (restoreBackupBtn) {
        restoreBackupBtn.addEventListener('click', () => {
          const backups = state.getTaskBackups();
          if (backups.length === 0) {
            modalManager.showToast('No auto-backups recorded yet', 'info');
            return;
          }
          const optionsHtml = backups.map((b, i) => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0.8rem; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); margin-bottom: 0.5rem;">
              <div>
                <strong style="color: var(--text-primary);">${b.count} tasks</strong>
                <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">${new Date(b.timestamp).toLocaleString()}</span>
              </div>
              <button class="btn btn-primary btn-sm" data-restore-index="${i}">Restore</button>
            </div>
          `).join('');

          modalManager.openModal({
            title: 'Restore from Recent Auto-Backup',
            bodyHtml: `
              <div style="display: flex; flex-direction: column; gap: 0.85rem;">
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0;">Select a recent local snapshot to merge your tasks back:</p>
                <div style="max-height: 250px; overflow-y: auto;">${optionsHtml}</div>
              </div>
            `,
            onOpen: (modalEl) => {
              modalEl.querySelectorAll('[data-restore-index]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                  const idx = parseInt(e.target.dataset.restoreIndex, 10);
                  state.restoreTaskBackup(idx);
                  modalManager.closeModal();
                  modalManager.showToast('Tasks restored from auto-backup!', 'success');
                });
              });
            }
          });
        });
      }

      // Export
      const exportBtn = container.querySelector('#exportDataBtn');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          state.exportJSON();
          modalManager.showToast('Backup JSON downloaded', 'success');
        });
      }

      // Import
      const importInput = container.querySelector('#importFileInput');
      if (importInput) {
        importInput.addEventListener('change', (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (event) => {
            const success = state.importJSON(event.target.result);
            if (success) {
              modalManager.closeModal();
              modalManager.showToast('Backup successfully restored!', 'success');
            } else {
              modalManager.showToast('Invalid JSON backup file', 'error');
            }
          };
          reader.readAsText(file);
        });
      }

      // Load Sample Data
      const loadSampleBtn = container.querySelector('#loadSampleDataBtn');
      if (loadSampleBtn) {
        loadSampleBtn.addEventListener('click', () => {
          state.loadSeedData();
          modalManager.closeModal();
          modalManager.showToast('Sample dataset loaded successfully', 'success');
        });
      }

      // Reset All Data
      const resetBtn = container.querySelector('#resetAllDataBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          modalManager.confirm({
            title: 'Clear All Data',
            message: 'Are you sure you want to erase all tasks, timetables, and activity logs? This action is irreversible.',
            confirmText: 'Yes, Erase All',
            onConfirm: () => {
              state.resetAllData();
              modalManager.closeModal();
              modalManager.showToast('All data cleared', 'info');
            }
          });
        });
      }
    }
  });
}
