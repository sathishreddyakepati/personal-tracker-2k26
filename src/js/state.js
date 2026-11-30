// Centralized State Management with localStorage and Event Dispatching
import { getTodayDateString, addDays } from './utils/dateUtils.js';
import { syncService } from '../lib/syncService.js';

export const CATEGORIES = [
  { id: 'Academic', name: 'Academic', color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.15)' },
  { id: 'DSA', name: 'DSA', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.15)' },
  { id: 'ML', name: 'ML', color: '#EC4899', bg: 'rgba(236, 72, 153, 0.15)' },
  { id: 'Python', name: 'Python', color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.15)' },
  { id: 'Project', name: 'Project', color: '#10B981', bg: 'rgba(16, 185, 129, 0.15)' },
  { id: 'Open Source', name: 'Open Source', color: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.15)' },
  { id: 'Certification', name: 'Certification', color: '#06B6D4', bg: 'rgba(6, 182, 212, 0.15)' },
  { id: 'Personal', name: 'Personal', color: '#64748B', bg: 'rgba(100, 116, 139, 0.15)' }
];

export function getCategoryStyle(categoryName) {
  const found = CATEGORIES.find(c => c.name.toLowerCase() === (categoryName || '').toLowerCase());
  return found || { id: categoryName, name: categoryName || 'General', color: '#94A3B8', bg: 'rgba(148, 163, 184, 0.15)' };
}

export const AMRITA_AIE_TIMETABLE = [
  // Monday
  { id: 'acad_mon_1', day: 'Monday', startTime: '08:25', endTime: '10:05', subject: '22AIE213 - Machine Learning Lab', classroom: 'AI-DISC Lab', faculty: 'Dr. G. Bharathi Mohan / Dr. E. Narayanan (A)', notes: 'Practical Lab' },
  { id: 'acad_mon_2', day: 'Monday', startTime: '10:20', endTime: '12:00', subject: '22AIE212 - Design and Analysis of Algorithms Lab', classroom: 'AI-DISC Lab', faculty: 'Dr. E. Narayanan / Ms. G Thiru Venkata Lakshmi (A)', notes: 'Practical Lab' },
  { id: 'acad_mon_3', day: 'Monday', startTime: '12:50', endTime: '13:40', subject: '22MAT230 - Mathematics for Computing 4', classroom: 'AB-302', faculty: 'Dr K Anitha (T) / Dr B Krithika (Prj)', notes: 'Theory Class' },
  { id: 'acad_mon_4', day: 'Monday', startTime: '13:40', endTime: '15:20', subject: '22AIE214 - Introduction to AI Robotics Lab', classroom: 'RACE Lab', faculty: 'Dr. Dev Kunwar Singh Chauhan', notes: 'Practical Lab' },
  { id: 'acad_mon_5', day: 'Monday', startTime: '15:20', endTime: '16:10', subject: 'Remedial Classes', classroom: 'AB-302', faculty: 'AIE Faculty', notes: 'Doubt clearing / tutorials' },

  // Tuesday
  { id: 'acad_tue_1', day: 'Tuesday', startTime: '08:25', endTime: '09:15', subject: '22AIE211 - Introduction to Communication & IoT', classroom: 'AB-302', faculty: 'Dr. Jinka Venkata Aravind / Dr. S. Krishnakumar (A)', notes: 'Theory Class' },
  { id: 'acad_tue_2', day: 'Tuesday', startTime: '09:15', endTime: '10:05', subject: '22BIO211 - Intelligence of Biological Systems 2', classroom: 'AB-302', faculty: 'Dr. I. R. Oviya / Mr. R. Ruban (A)', notes: 'Theory Class' },
  { id: 'acad_tue_3', day: 'Tuesday', startTime: '10:20', endTime: '11:10', subject: '23GER230 - Free Elective 1 (German for Beginners I)', classroom: 'AB-302', faculty: 'Ms. T. S. Swathi', notes: 'Elective Theory Class' },
  { id: 'acad_tue_4', day: 'Tuesday', startTime: '11:10', endTime: '12:00', subject: '23ADM211 - Leadership Lessons from Ramayana', classroom: 'AB-302', faculty: 'Dr. S. Thiagarajan', notes: 'Theory Class' },
  { id: 'acad_tue_5', day: 'Tuesday', startTime: '12:50', endTime: '13:40', subject: '22AIE213 - Machine Learning', classroom: 'AB-302', faculty: 'Dr. G. Bharathi Mohan / Dr. E. Narayanan (A)', notes: 'Theory Class' },
  { id: 'acad_tue_6', day: 'Tuesday', startTime: '13:40', endTime: '15:20', subject: '22MAT230 - Mathematics for Computing 4', classroom: 'AB-302', faculty: 'Dr K Anitha (T) / Dr B Krithika (Prj)', notes: 'Theory / Tutorial' },
  { id: 'acad_tue_7', day: 'Tuesday', startTime: '15:20', endTime: '16:10', subject: 'Remedial Classes', classroom: 'AB-302', faculty: 'AIE Faculty', notes: 'Doubt clearing / tutorials' },

  // Wednesday
  { id: 'acad_wed_1', day: 'Wednesday', startTime: '08:25', endTime: '09:15', subject: '22MAT230 - Mathematics for Computing 4', classroom: 'AB-302', faculty: 'Dr K Anitha (T) / Dr B Krithika (Prj)', notes: 'Theory Class' },
  { id: 'acad_wed_2', day: 'Wednesday', startTime: '09:15', endTime: '10:05', subject: '22AIE214 - Introduction to AI Robotics', classroom: 'AB-302', faculty: 'Dr. Dev Kunwar Singh Chauhan', notes: 'Theory Class' },
  { id: 'acad_wed_3', day: 'Wednesday', startTime: '10:20', endTime: '12:00', subject: 'CARE Training (Placement Training)', classroom: 'AB-302', faculty: 'Dr. J. Umamageswaran', notes: 'Placement Training' },
  { id: 'acad_wed_4', day: 'Wednesday', startTime: '12:50', endTime: '13:40', subject: '22AIE212 - Design and Analysis of Algorithms', classroom: 'AB-302', faculty: 'Dr. E. Narayanan / Ms. G Thiru Venkata Lakshmi (A)', notes: 'Theory Class' },
  { id: 'acad_wed_5', day: 'Wednesday', startTime: '13:40', endTime: '15:20', subject: '22AIE211 - Introduction to Communication & IoT Lab', classroom: 'AI-DISC Lab', faculty: 'Dr. Jinka Venkata Aravind / Dr. S. Krishnakumar (A)', notes: 'IoT Practical Lab' },
  { id: 'acad_wed_6', day: 'Wednesday', startTime: '15:20', endTime: '16:10', subject: 'Remedial Classes', classroom: 'AB-302', faculty: 'AIE Faculty', notes: 'Doubt clearing / tutorials' },

  // Thursday
  { id: 'acad_thu_1', day: 'Thursday', startTime: '08:25', endTime: '09:15', subject: '22AIE213 - Machine Learning', classroom: 'AB-302', faculty: 'Dr. G. Bharathi Mohan / Dr. E. Narayanan (A)', notes: 'Theory Class' },
  { id: 'acad_thu_2', day: 'Thursday', startTime: '09:15', endTime: '10:05', subject: '19SSK211 - Soft Skills 1', classroom: 'AB-302', faculty: 'Mr. E V. Kamal Prasad (Apt) / Ms. B. Gayathri (Ver)', notes: 'B1: Aptitude (APT) / B2: Verbal (VER)' },
  { id: 'acad_thu_3', day: 'Thursday', startTime: '10:20', endTime: '11:10', subject: '19SSK211 - Soft Skills 1', classroom: 'AB-302', faculty: 'Mr. E V. Kamal Prasad (Apt) / Mr. Saptarshi Chatterjee (SSK)', notes: 'B2: Aptitude (APT) / B1: Soft Skills (SSK)' },
  { id: 'acad_thu_4', day: 'Thursday', startTime: '11:10', endTime: '12:00', subject: '19SSK211 - Soft Skills 1', classroom: 'AB-302', faculty: 'Ms. B. Gayathri (Ver) / Mr. Saptarshi Chatterjee (SSK)', notes: 'B2: Soft Skills (SSK) / B1: Verbal (VER)' },
  { id: 'acad_thu_5', day: 'Thursday', startTime: '12:50', endTime: '13:40', subject: '22AIE211 - Introduction to Communication & IoT', classroom: 'AB-302', faculty: 'Dr. Jinka Venkata Aravind / Dr. S. Krishnakumar (A)', notes: 'Theory Class' },
  { id: 'acad_thu_6', day: 'Thursday', startTime: '13:40', endTime: '15:20', subject: '22AIE214 - Introduction to AI Robotics Lab', classroom: 'RACE Lab', faculty: 'Dr. Dev Kunwar Singh Chauhan', notes: 'Practical Lab' },
  { id: 'acad_thu_7', day: 'Thursday', startTime: '15:20', endTime: '16:10', subject: 'Remedial Classes', classroom: 'AB-302', faculty: 'AIE Faculty', notes: 'Doubt clearing / tutorials' },

  // Friday
  { id: 'acad_fri_1', day: 'Friday', startTime: '08:25', endTime: '09:15', subject: '22AIE212 - Design and Analysis of Algorithms', classroom: 'AB-302', faculty: 'Dr. E. Narayanan / Ms. G Thiru Venkata Lakshmi (A)', notes: 'Theory Class' },
  { id: 'acad_fri_2', day: 'Friday', startTime: '09:15', endTime: '10:05', subject: '22AIE214 - Introduction to AI Robotics', classroom: 'AB-302', faculty: 'Dr. Dev Kunwar Singh Chauhan', notes: 'Theory Class' },
  { id: 'acad_fri_3', day: 'Friday', startTime: '10:20', endTime: '11:10', subject: '19ENV300 - Environmental Science', classroom: 'AB-302', faculty: 'Dr. I. R. Oviya', notes: 'Theory Class' },
  { id: 'acad_fri_4', day: 'Friday', startTime: '11:10', endTime: '12:00', subject: '22MAT230 - Mathematics for Computing 4', classroom: 'AB-302', faculty: 'Dr K Anitha (T) / Dr B Krithika (Prj)', notes: 'Theory Class' },
  { id: 'acad_fri_5', day: 'Friday', startTime: '12:50', endTime: '13:40', subject: '23GER230 - Free Elective 1 (German for Beginners I)', classroom: 'AB-302', faculty: 'Ms. T. S. Swathi', notes: 'Elective Theory Class' },
  { id: 'acad_fri_6', day: 'Friday', startTime: '13:40', endTime: '15:20', subject: '22BIO211 - Intelligence of Biological Systems 2 Lab', classroom: 'AI-DISC Lab', faculty: 'Dr. I. R. Oviya / Mr. R. Ruban (A)', notes: 'Practical Lab' },
  { id: 'acad_fri_7', day: 'Friday', startTime: '15:20', endTime: '16:10', subject: 'Remedial Classes', classroom: 'AB-302', faculty: 'AIE Faculty', notes: 'Doubt clearing / tutorials' }
];

class StateStore {
  constructor() {
    this.STORAGE_KEYS = {
      TASKS: 'pt_tasks_v2',
      ACADEMIC_TIMETABLE: 'pt_academic_tt_v2',
      CAREER_TIMETABLE: 'pt_career_tt_v2',
      ACTIVITIES: 'pt_activities_v2',
      INITIALIZED: 'pt_initialized_v2',
      ROADMAPS: 'pt_roadmaps_v1',
      ROADMAP_SECTIONS: 'pt_roadmap_sections_v1',
      ROADMAP_ITEMS: 'pt_roadmap_items_v1',
      ROADMAP_PROBLEM_TOPICS: 'pt_roadmap_problem_topics_v1'
    };

    this.listeners = new Set();
    this.tasks = [];
    this.academicTimetable = [];
    this.careerTimetable = [];
    this.activities = [];
    this.roadmaps = [];
    this.roadmapSections = [];
    this.roadmapItems = [];
    this.roadmapProblemTopics = [];
    this.deletedTaskIds = new Set(JSON.parse(localStorage.getItem('pt_deleted_task_ids') || '[]'));

    this.init();
  }

  saveDeletedTaskIds() {
    try {
      localStorage.setItem('pt_deleted_task_ids', JSON.stringify(Array.from(this.deletedTaskIds)));
    } catch (e) {
      console.error('Failed to save deletedTaskIds', e);
    }
  }

  init() {
    // Purge old v1 test keys to guarantee clean slate
    const oldKeys = ['pt_tasks_v1', 'pt_academic_tt_v1', 'pt_career_tt_v1', 'pt_activities_v1', 'pt_has_seeded_v1'];
    oldKeys.forEach(k => {
      try {
        localStorage.removeItem(k);
      } catch (e) {
        // ignore
      }
    });

    const isInitialized = localStorage.getItem(this.STORAGE_KEYS.INITIALIZED);
    if (!isInitialized) {
      this.tasks = [];
      this.academicTimetable = [...AMRITA_AIE_TIMETABLE];
      this.careerTimetable = [];
      this.activities = [];
      this.roadmaps = [];
      this.roadmapSections = [];
      this.roadmapItems = [];
      this.roadmapProblemTopics = [];
      localStorage.setItem('pt_tt_version_v2', 'sem4_even_2026_27');
      this.save();
    } else {
      this.loadFromStorage();
    }

    // Auto-sync with Supabase if syncKey is configured
    if (syncService.isConfigured()) {
      this.syncWithCloud(true);
    }

    if (typeof window !== 'undefined' && !this._focusSyncAttached) {
      this._focusSyncAttached = true;
      window.addEventListener('focus', () => {
        if (syncService.isConfigured()) {
          this.syncWithCloud(true);
        }
      });
    }
  }

  loadFromStorage() {
    try {
      this.tasks = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.TASKS) || '[]');
      this.academicTimetable = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.ACADEMIC_TIMETABLE) || '[]');
      this.careerTimetable = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.CAREER_TIMETABLE) || '[]');
      this.activities = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.ACTIVITIES) || '[]');
      this.roadmaps = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.ROADMAPS) || '[]');
      this.roadmapSections = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.ROADMAP_SECTIONS) || '[]');
      this.roadmapItems = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.ROADMAP_ITEMS) || '[]');
      this.roadmapProblemTopics = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.ROADMAP_PROBLEM_TOPICS) || '[]');

      // Auto-migrate academic timetable to Even Semester (Sem IV 2026-2027) if not already migrated
      const currentTtVersion = localStorage.getItem('pt_tt_version_v2');
      if (currentTtVersion !== 'sem4_even_2026_27') {
        this.academicTimetable = [...AMRITA_AIE_TIMETABLE];
        localStorage.setItem(this.STORAGE_KEYS.ACADEMIC_TIMETABLE, JSON.stringify(this.academicTimetable));
        localStorage.setItem('pt_tt_version_v2', 'sem4_even_2026_27');
      }

      // Safe migration for existing/legacy numeric target roadmaps -> Problem Roadmaps
      this.migrateLegacyNumericRoadmaps();
    } catch (e) {
      console.error('Error loading data from localStorage', e);
      this.tasks = [];
      this.academicTimetable = [];
      this.careerTimetable = [];
      this.activities = [];
      this.roadmaps = [];
      this.roadmapSections = [];
      this.roadmapItems = [];
      this.roadmapProblemTopics = [];
    }
  }

  migrateLegacyNumericRoadmaps() {
    let hasChanges = false;
    this.roadmaps.forEach(roadmap => {
      if (roadmap.progressType === 'numeric') {
        roadmap.progressType = 'problems';
        hasChanges = true;
      }
      if (roadmap.progressType === 'problems') {
        const existingTopics = this.roadmapProblemTopics.filter(t => t.roadmapId === roadmap.id);
        if (existingTopics.length === 0 && (roadmap.targetValue !== undefined || roadmap.currentValue !== undefined)) {
          const topicTitle = (roadmap.unit && roadmap.unit !== 'Problems' && roadmap.unit !== 'Units') 
            ? roadmap.unit 
            : 'Arrays';
          const newTopic = {
            id: 'top_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
            roadmapId: roadmap.id,
            title: topicTitle,
            solved: Math.max(0, Number(roadmap.currentValue) || 0),
            total: Math.max(1, Number(roadmap.targetValue) || 1),
            order: 0,
            createdAt: roadmap.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          this.roadmapProblemTopics.push(newTopic);
          hasChanges = true;
        }
      }
    });

    if (hasChanges) {
      this.saveRoadmaps();
    }
  }

  save(triggerCloudSync = true, immediate = false) {
    try {
      localStorage.setItem(this.STORAGE_KEYS.TASKS, JSON.stringify(this.tasks));
      localStorage.setItem(this.STORAGE_KEYS.ACADEMIC_TIMETABLE, JSON.stringify(this.academicTimetable));
      localStorage.setItem(this.STORAGE_KEYS.CAREER_TIMETABLE, JSON.stringify(this.careerTimetable));
      localStorage.setItem(this.STORAGE_KEYS.ACTIVITIES, JSON.stringify(this.activities));
      localStorage.setItem(this.STORAGE_KEYS.ROADMAPS, JSON.stringify(this.roadmaps));
      localStorage.setItem(this.STORAGE_KEYS.ROADMAP_SECTIONS, JSON.stringify(this.roadmapSections));
      localStorage.setItem(this.STORAGE_KEYS.ROADMAP_ITEMS, JSON.stringify(this.roadmapItems));
      localStorage.setItem(this.STORAGE_KEYS.ROADMAP_PROBLEM_TOPICS, JSON.stringify(this.roadmapProblemTopics));
      localStorage.setItem(this.STORAGE_KEYS.INITIALIZED, 'true');
      
      this.saveTaskBackup();

      const nowIso = new Date().toISOString();
      localStorage.setItem('pt_last_saved_at', nowIso);
      this.notify();

      if (triggerCloudSync && syncService.isConfigured()) {
        if (immediate) {
          syncService.flushPendingPush(() => this.serializeState());
        } else {
          syncService.queueAutoSync(() => this.serializeState());
        }
      }
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }

  saveTaskBackup() {
    try {
      if (this.tasks && this.tasks.length > 0) {
        const backups = JSON.parse(localStorage.getItem('pt_tasks_backups') || '[]');
        const currentStr = JSON.stringify(this.tasks);
        const lastStr = backups.length > 0 ? JSON.stringify(backups[0].tasks) : '';
        if (currentStr !== lastStr) {
          backups.unshift({
            timestamp: new Date().toISOString(),
            count: this.tasks.length,
            tasks: this.tasks
          });
          if (backups.length > 10) backups.pop();
          localStorage.setItem('pt_tasks_backups', JSON.stringify(backups));
        }
      }
    } catch (e) {
      console.warn('Backup save error', e);
    }
  }

  getTaskBackups() {
    try {
      return JSON.parse(localStorage.getItem('pt_tasks_backups') || '[]');
    } catch (e) {
      return [];
    }
  }

  restoreTaskBackup(index = 0) {
    const backups = this.getTaskBackups();
    if (backups[index] && Array.isArray(backups[index].tasks)) {
      this.tasks = this.mergeTasks(this.tasks, backups[index].tasks);
      this.save(true, true);
      this.notify();
      return true;
    }
    return false;
  }

  serializeState() {
    return {
      version: '2.0',
      updatedAt: localStorage.getItem('pt_last_saved_at') || new Date().toISOString(),
      tasks: this.tasks,
      academicTimetable: this.academicTimetable,
      careerTimetable: this.careerTimetable,
      activities: this.activities,
      roadmaps: this.roadmaps,
      roadmapSections: this.roadmapSections,
      roadmapItems: this.roadmapItems,
      roadmapProblemTopics: this.roadmapProblemTopics
    };
  }

  /**
   * Smart non-destructive task merging: never drops locally added tasks!
   */
  mergeTasks(localTasks, incomingTasks) {
    const map = new Map();

    // 1. Keep local tasks
    (localTasks || []).forEach(t => {
      if (t && t.id) map.set(t.id, { ...t });
    });

    // 2. Merge incoming tasks from cloud / other device
    (incomingTasks || []).forEach(incoming => {
      if (!incoming || !incoming.id) return;
      if (this.deletedTaskIds.has(incoming.id)) return; // explicitly deleted

      if (!map.has(incoming.id)) {
        // New task from another device
        map.set(incoming.id, incoming);
      } else {
        // Exists in both: keep the newer version
        const local = map.get(incoming.id);
        const localTime = new Date(local.updatedAt || local.completedAt || local.createdAt || 0).getTime();
        const incomingTime = new Date(incoming.updatedAt || incoming.completedAt || incoming.createdAt || 0).getTime();
        if (incomingTime > localTime) {
          map.set(incoming.id, { ...local, ...incoming });
        }
      }
    });

    return Array.from(map.values()).sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });
  }

  mergeEntities(localList, incomingList) {
    const map = new Map();
    (localList || []).forEach(item => { if (item && item.id) map.set(item.id, item); });
    (incomingList || []).forEach(incoming => {
      if (incoming && incoming.id && !map.has(incoming.id)) {
        map.set(incoming.id, incoming);
      }
    });
    return Array.from(map.values());
  }

  loadSerializedState(data) {
    if (!data || typeof data !== 'object') return false;
    
    // Smart non-destructive merge: local tasks are NEVER wiped!
    if (Array.isArray(data.tasks)) {
      this.tasks = this.mergeTasks(this.tasks, data.tasks);
    }
    if (Array.isArray(data.academicTimetable)) {
      this.academicTimetable = this.mergeEntities(this.academicTimetable, data.academicTimetable);
    }
    if (Array.isArray(data.careerTimetable)) {
      this.careerTimetable = this.mergeEntities(this.careerTimetable, data.careerTimetable);
    }
    if (Array.isArray(data.activities)) {
      this.activities = this.mergeEntities(this.activities, data.activities);
    }
    if (Array.isArray(data.roadmaps)) {
      this.roadmaps = this.mergeEntities(this.roadmaps, data.roadmaps);
    }
    if (Array.isArray(data.roadmapSections)) {
      this.roadmapSections = this.mergeEntities(this.roadmapSections, data.roadmapSections);
    }
    if (Array.isArray(data.roadmapItems)) {
      this.roadmapItems = this.mergeEntities(this.roadmapItems, data.roadmapItems);
    }
    if (Array.isArray(data.roadmapProblemTopics)) {
      this.roadmapProblemTopics = this.mergeEntities(this.roadmapProblemTopics, data.roadmapProblemTopics);
    }
    
    // Save locally without re-triggering sync loop
    this.save(false);
    return true;
  }

  async syncWithCloud(silent = false) {
    if (!syncService.isConfigured()) {
      return { success: false, error: 'Cloud sync not configured' };
    }

    try {
      // 1. If any local change is waiting in debounce, push it first!
      if (syncService.hasPendingPush()) {
        await syncService.flushPendingPush(() => this.serializeState());
      }

      // 2. Fetch cloud state
      const res = await syncService.pullData();
      if (res.success && res.data) {
        // 3. Smart merge: merges incoming cloud tasks with local tasks without dropping local tasks!
        this.loadSerializedState(res.data);

        // 4. Push the merged state back to cloud so both device & cloud have 100% of tasks!
        const pushRes = await syncService.pushData(this.serializeState());
        return { success: pushRes.success, action: 'merged', timestamp: pushRes.timestamp };
      } else if (!res.data) {
        // No data in cloud yet: push laptop data to initialize cloud
        const pushRes = await syncService.pushData(this.serializeState());
        return { success: pushRes.success, action: 'initialized_cloud', timestamp: pushRes.timestamp };
      }
      return res;
    } catch (e) {
      console.error('Cloud sync error:', e);
      return { success: false, error: e.message || 'Sync failed' };
    }
  }

  saveRoadmaps() {
    try {
      localStorage.setItem(this.STORAGE_KEYS.ROADMAPS, JSON.stringify(this.roadmaps));
      localStorage.setItem(this.STORAGE_KEYS.ROADMAP_SECTIONS, JSON.stringify(this.roadmapSections));
      localStorage.setItem(this.STORAGE_KEYS.ROADMAP_ITEMS, JSON.stringify(this.roadmapItems));
      localStorage.setItem(this.STORAGE_KEYS.ROADMAP_PROBLEM_TOPICS, JSON.stringify(this.roadmapProblemTopics));
      this.notify();
    } catch (e) {
      console.error('Failed to save roadmaps to localStorage', e);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach(fn => {
      try {
        fn(this);
      } catch (err) {
        console.error('Listener callback error', err);
      }
    });
  }

  // --- Task Methods ---
  addTask(taskData) {
    const newTask = {
      id: 'task_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      title: taskData.title.trim(),
      category: taskData.category || 'Academic',
      date: taskData.date || getTodayDateString(),
      status: taskData.status || 'pending', // pending | completed
      priority: taskData.priority || 'medium', // low | medium | high
      plannedDuration: Number(taskData.plannedDuration) || 0,
      actualDuration: Number(taskData.actualDuration) || 0,
      notes: taskData.notes ? taskData.notes.trim() : '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: taskData.status === 'completed' ? new Date().toISOString() : null
    };

    this.deletedTaskIds.delete(newTask.id);
    this.saveDeletedTaskIds();

    this.tasks.unshift(newTask);
    this.save(true, true); // Immediate cloud push
    return newTask;
  }

  updateTask(id, updates) {
    const idx = this.tasks.findIndex(t => t.id === id);
    if (idx !== -1) {
      const current = this.tasks[idx];
      const updated = { ...current, ...updates, updatedAt: new Date().toISOString() };

      if (updates.status === 'completed' && current.status !== 'completed') {
        updated.completedAt = new Date().toISOString();
        if (!updated.actualDuration && updated.plannedDuration) {
          updated.actualDuration = updated.plannedDuration;
        }
      } else if (updates.status === 'pending') {
        updated.completedAt = null;
      }

      this.tasks[idx] = updated;
      const isOnlyDuration = Object.keys(updates).length === 1 && 'actualDuration' in updates;
      this.save(true, !isOnlyDuration);
      return updated;
    }
    return null;
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.deletedTaskIds.add(id);
    if (this.deletedTaskIds.size > 200) {
      const first = this.deletedTaskIds.values().next().value;
      this.deletedTaskIds.delete(first);
    }
    this.saveDeletedTaskIds();
    this.save(true, true); // Immediate cloud push
  }

  toggleTaskCompletion(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      const isCompleted = task.status === 'completed';
      return this.updateTask(id, {
        status: isCompleted ? 'pending' : 'completed'
      });
    }
    return null;
  }

  // --- Academic Timetable Methods ---
  addAcademicSlot(slotData) {
    const newSlot = {
      id: 'acad_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      day: slotData.day, // Monday .. Sunday
      startTime: slotData.startTime, // '09:00'
      endTime: slotData.endTime, // '10:00'
      subject: slotData.subject.trim(),
      classroom: slotData.classroom ? slotData.classroom.trim() : '',
      faculty: slotData.faculty ? slotData.faculty.trim() : '',
      notes: slotData.notes ? slotData.notes.trim() : ''
    };

    this.academicTimetable.push(newSlot);
    this.sortTimetable(this.academicTimetable);
    this.save();
    return newSlot;
  }

  updateAcademicSlot(id, updates) {
    const idx = this.academicTimetable.findIndex(s => s.id === id);
    if (idx !== -1) {
      this.academicTimetable[idx] = { ...this.academicTimetable[idx], ...updates };
      this.sortTimetable(this.academicTimetable);
      this.save();
      return this.academicTimetable[idx];
    }
    return null;
  }

  deleteAcademicSlot(id) {
    this.academicTimetable = this.academicTimetable.filter(s => s.id !== id);
    this.save();
  }

  resetAcademicTimetable() {
    this.academicTimetable = [...AMRITA_AIE_TIMETABLE];
    localStorage.setItem('pt_tt_version_v2', 'sem4_even_2026_27');
    this.save();
  }

  // --- Career Timetable Methods ---
  addCareerSlot(slotData) {
    const newSlot = {
      id: 'career_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      day: slotData.day,
      startTime: slotData.startTime,
      endTime: slotData.endTime,
      activity: slotData.activity.trim(),
      category: slotData.category || 'DSA',
      notes: slotData.notes ? slotData.notes.trim() : ''
    };

    this.careerTimetable.push(newSlot);
    this.sortTimetable(this.careerTimetable);
    this.save();
    return newSlot;
  }

  updateCareerSlot(id, updates) {
    const idx = this.careerTimetable.findIndex(s => s.id === id);
    if (idx !== -1) {
      this.careerTimetable[idx] = { ...this.careerTimetable[idx], ...updates };
      this.sortTimetable(this.careerTimetable);
      this.save();
      return this.careerTimetable[idx];
    }
    return null;
  }

  deleteCareerSlot(id) {
    this.careerTimetable = this.careerTimetable.filter(s => s.id !== id);
    this.save();
  }

  sortTimetable(slots) {
    slots.sort((a, b) => a.startTime.localeCompare(b.startTime));
  }

  // --- Activity / Work Log Methods ---
  addActivity(actData) {
    const newActivity = {
      id: 'act_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      date: actData.date || getTodayDateString(),
      title: actData.title.trim(),
      category: actData.category || 'DSA',
      duration: Number(actData.duration) || 0, // in minutes
      quantity: actData.quantity ? actData.quantity.trim() : '',
      notes: actData.notes ? actData.notes.trim() : '',
      timestamp: new Date().toISOString()
    };

    this.activities.unshift(newActivity);
    this.save();
    return newActivity;
  }

  updateActivity(id, updates) {
    const idx = this.activities.findIndex(a => a.id === id);
    if (idx !== -1) {
      this.activities[idx] = {
        ...this.activities[idx],
        ...updates,
        duration: updates.duration !== undefined ? Number(updates.duration) : this.activities[idx].duration
      };
      this.save();
      return this.activities[idx];
    }
    return null;
  }

  deleteActivity(id) {
    this.activities = this.activities.filter(a => a.id !== id);
    this.save();
  }

  // --- Roadmap Methods ---
  cleanBulkTitle(raw) {
    if (!raw) return '';
    let str = raw.trim();
    // Common numbering formats: 01 →, 01 ->, 01 -, 01., 01), 1., 1), 1 -, 1:, #1, [1]
    return str.replace(/^(?:\d+[\s.:)→>–—-]+|#\d+\s*|\[\d+\]\s*)/, '').trim();
  }

  addRoadmap(data) {
    const isProblem = data.progressType === 'problems' || data.progressType === 'numeric';
    const newRoadmap = {
      id: 'roadmap_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      title: (data.title || '').trim(),
      category: data.category || 'DSA',
      description: (data.description || '').trim(),
      progressType: isProblem ? 'problems' : 'checklist',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.roadmaps.unshift(newRoadmap);
    this.saveRoadmaps();
    return newRoadmap;
  }

  updateRoadmap(id, updates) {
    const idx = this.roadmaps.findIndex(r => r.id === id);
    if (idx !== -1) {
      const current = this.roadmaps[idx];
      const updated = {
        ...current,
        ...updates,
        title: updates.title !== undefined ? updates.title.trim() : current.title,
        description: updates.description !== undefined ? updates.description.trim() : current.description,
        category: updates.category !== undefined ? updates.category : current.category,
        updatedAt: new Date().toISOString()
      };

      this.roadmaps[idx] = updated;
      this.saveRoadmaps();
      return updated;
    }
    return null;
  }

  deleteRoadmap(id) {
    this.roadmaps = this.roadmaps.filter(r => r.id !== id);
    this.roadmapSections = this.roadmapSections.filter(s => s.roadmapId !== id);
    this.roadmapItems = this.roadmapItems.filter(i => i.roadmapId !== id);
    this.roadmapProblemTopics = this.roadmapProblemTopics.filter(t => t.roadmapId !== id);
    this.saveRoadmaps();
  }

  // --- Roadmap Sections Methods ---
  addRoadmapSection(data) {
    const existing = this.roadmapSections.filter(s => s.roadmapId === data.roadmapId);
    const nextOrder = existing.length > 0 
      ? Math.max(...existing.map(s => s.order ?? 0)) + 1 
      : 0;

    const newSection = {
      id: 'sec_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      roadmapId: data.roadmapId,
      title: (data.title || '').trim(),
      order: data.order !== undefined ? Number(data.order) : nextOrder
    };

    this.roadmapSections.push(newSection);
    this.saveRoadmaps();
    return newSection;
  }

  updateRoadmapSection(id, updates) {
    const idx = this.roadmapSections.findIndex(s => s.id === id);
    if (idx !== -1) {
      this.roadmapSections[idx] = {
        ...this.roadmapSections[idx],
        ...updates,
        title: updates.title !== undefined ? updates.title.trim() : this.roadmapSections[idx].title
      };
      this.saveRoadmaps();
      return this.roadmapSections[idx];
    }
    return null;
  }

  deleteRoadmapSection(id) {
    const section = this.roadmapSections.find(s => s.id === id);
    if (!section) return;

    // Preserving items: Move any items in this section to unsectioned (sectionId: null)
    this.roadmapItems.forEach(item => {
      if (item.sectionId === id) {
        item.sectionId = null;
        item.updatedAt = new Date().toISOString();
      }
    });

    this.roadmapSections = this.roadmapSections.filter(s => s.id !== id);
    this.saveRoadmaps();
  }

  reorderRoadmapSections(roadmapId, sectionId, direction) {
    const sections = this.roadmapSections
      .filter(s => s.roadmapId === roadmapId)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    const index = sections.findIndex(s => s.id === sectionId);
    if (index === -1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sections.length) return;

    const currentOrder = sections[index].order ?? index;
    const targetOrder = sections[targetIndex].order ?? targetIndex;

    sections[index].order = targetOrder;
    sections[targetIndex].order = currentOrder;

    sections.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    sections.forEach((s, idx) => { s.order = idx; });

    this.saveRoadmaps();
  }

  // --- Roadmap Items Methods ---
  addRoadmapItem(data) {
    const sectionKey = data.sectionId || null;
    const existing = this.roadmapItems.filter(i => 
      i.roadmapId === data.roadmapId && 
      (i.sectionId || null) === sectionKey
    );
    const nextOrder = existing.length > 0 
      ? Math.max(...existing.map(i => i.order ?? 0)) + 1 
      : 0;

    const newItem = {
      id: 'item_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      roadmapId: data.roadmapId,
      sectionId: sectionKey,
      title: (data.title || '').trim(),
      description: (data.description || '').trim(),
      resourceUrl: (data.resourceUrl || '').trim(),
      completed: Boolean(data.completed),
      order: data.order !== undefined ? Number(data.order) : nextOrder,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.roadmapItems.push(newItem);
    this.saveRoadmaps();
    return newItem;
  }

  bulkAddRoadmapItems(roadmapId, sectionId, lines) {
    const rawLines = Array.isArray(lines) ? lines : (lines || '').split('\n');
    const validTitles = [];

    for (const line of rawLines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const cleaned = this.cleanBulkTitle(trimmed);
      if (cleaned.length > 0) {
        validTitles.push(cleaned);
      }
    }

    if (validTitles.length === 0) return [];

    const sectionKey = sectionId || null;
    const existing = this.roadmapItems.filter(i => 
      i.roadmapId === roadmapId && 
      (i.sectionId || null) === sectionKey
    );
    let startOrder = existing.length > 0 
      ? Math.max(...existing.map(i => i.order ?? 0)) + 1 
      : 0;

    const now = new Date().toISOString();
    const createdItems = validTitles.map((title, idx) => ({
      id: 'item_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).substring(2, 6),
      roadmapId,
      sectionId: sectionKey,
      title,
      description: '',
      resourceUrl: '',
      completed: false,
      order: startOrder + idx,
      createdAt: now,
      updatedAt: now
    }));

    // Atomic insertion: all or none
    this.roadmapItems.push(...createdItems);
    this.saveRoadmaps();
    return createdItems;
  }

  updateRoadmapItem(id, updates) {
    const idx = this.roadmapItems.findIndex(i => i.id === id);
    if (idx !== -1) {
      const current = this.roadmapItems[idx];
      const updated = {
        ...current,
        ...updates,
        title: updates.title !== undefined ? updates.title.trim() : current.title,
        description: updates.description !== undefined ? updates.description.trim() : current.description,
        resourceUrl: updates.resourceUrl !== undefined ? updates.resourceUrl.trim() : current.resourceUrl,
        sectionId: updates.sectionId !== undefined ? (updates.sectionId || null) : current.sectionId,
        updatedAt: new Date().toISOString()
      };
      this.roadmapItems[idx] = updated;
      this.saveRoadmaps();
      return updated;
    }
    return null;
  }

  deleteRoadmapItem(id) {
    this.roadmapItems = this.roadmapItems.filter(i => i.id !== id);
    this.saveRoadmaps();
  }

  toggleRoadmapItem(id) {
    const item = this.roadmapItems.find(i => i.id === id);
    if (item) {
      item.completed = !item.completed;
      item.updatedAt = new Date().toISOString();
      this.saveRoadmaps();
      return item;
    }
    return null;
  }

  reorderRoadmapItems(roadmapId, sectionId, itemId, direction) {
    const sectionKey = sectionId || null;
    const items = this.roadmapItems
      .filter(i => i.roadmapId === roadmapId && (i.sectionId || null) === sectionKey)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    const index = items.findIndex(i => i.id === itemId);
    if (index === -1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    const currentOrder = items[index].order ?? index;
    const targetOrder = items[targetIndex].order ?? targetIndex;

    items[index].order = targetOrder;
    items[targetIndex].order = currentOrder;

    items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    items.forEach((item, idx) => { item.order = idx; });

    this.saveRoadmaps();
  }

  moveRoadmapItemSection(itemId, newSectionId) {
    const item = this.roadmapItems.find(i => i.id === itemId);
    if (item) {
      const sectionKey = newSectionId || null;
      item.sectionId = sectionKey;
      const targetItems = this.roadmapItems.filter(i => 
        i.roadmapId === item.roadmapId && 
        (i.sectionId || null) === sectionKey && 
        i.id !== itemId
      );
      item.order = targetItems.length > 0 ? Math.max(...targetItems.map(i => i.order ?? 0)) + 1 : 0;
      item.updatedAt = new Date().toISOString();
      this.saveRoadmaps();
      return item;
    }
    return null;
  }

  // --- Problem Roadmap Topic Methods ---
  addProblemTopic(data) {
    const existing = this.roadmapProblemTopics.filter(t => t.roadmapId === data.roadmapId);
    const nextOrder = existing.length > 0 
      ? Math.max(...existing.map(t => t.order ?? 0)) + 1 
      : 0;

    const total = Math.max(1, Number(data.total) || 1);
    const solved = Math.min(total, Math.max(0, Number(data.solved) || 0));

    const newTopic = {
      id: 'top_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      roadmapId: data.roadmapId,
      title: (data.title || '').trim(),
      solved,
      total,
      order: data.order !== undefined ? Number(data.order) : nextOrder,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.roadmapProblemTopics.push(newTopic);
    this.saveRoadmaps();
    return newTopic;
  }

  updateProblemTopic(id, updates) {
    const idx = this.roadmapProblemTopics.findIndex(t => t.id === id);
    if (idx !== -1) {
      const current = this.roadmapProblemTopics[idx];
      const newTotal = updates.total !== undefined ? Math.max(1, Number(updates.total) || 1) : current.total;
      const newSolved = updates.solved !== undefined 
        ? Math.min(newTotal, Math.max(0, Number(updates.solved) || 0)) 
        : Math.min(newTotal, current.solved);

      const updated = {
        ...current,
        ...updates,
        title: updates.title !== undefined ? updates.title.trim() : current.title,
        solved: newSolved,
        total: newTotal,
        updatedAt: new Date().toISOString()
      };

      this.roadmapProblemTopics[idx] = updated;
      this.saveRoadmaps();
      return updated;
    }
    return null;
  }

  deleteProblemTopic(id) {
    this.roadmapProblemTopics = this.roadmapProblemTopics.filter(t => t.id !== id);
    this.saveRoadmaps();
  }

  stepProblemTopicSolved(id, step) {
    const topic = this.roadmapProblemTopics.find(t => t.id === id);
    if (!topic) return { success: false, message: 'Topic not found' };

    const targetVal = topic.solved + step;
    if (targetVal < 0) {
      return { success: false, message: 'Solved count cannot be less than 0' };
    }
    if (targetVal > topic.total) {
      return { success: false, message: `Solved count cannot exceed total (${topic.total})` };
    }

    topic.solved = targetVal;
    topic.updatedAt = new Date().toISOString();
    this.saveRoadmaps();
    return { success: true, topic };
  }

  reorderProblemTopics(roadmapId, topicId, direction) {
    const topics = this.roadmapProblemTopics
      .filter(t => t.roadmapId === roadmapId)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    const index = topics.findIndex(t => t.id === topicId);
    if (index === -1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= topics.length) return;

    const currentOrder = topics[index].order ?? index;
    const targetOrder = topics[targetIndex].order ?? targetIndex;

    topics[index].order = targetOrder;
    topics[targetIndex].order = currentOrder;

    topics.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    topics.forEach((t, idx) => { t.order = idx; });

    this.saveRoadmaps();
  }

  getRoadmapProgress(roadmapId) {
    const roadmap = this.roadmaps.find(r => r.id === roadmapId);
    if (!roadmap) {
      return { percentage: 0, completedCount: 0, totalCount: 0, progressText: '0%', isChecklist: true, isProblems: false };
    }

    if (roadmap.progressType === 'problems' || roadmap.progressType === 'numeric') {
      const topics = this.roadmapProblemTopics
        .filter(t => t.roadmapId === roadmapId)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

      const totalSolved = topics.reduce((acc, t) => acc + (Number(t.solved) || 0), 0);
      const totalProblems = topics.reduce((acc, t) => acc + (Number(t.total) || 0), 0);
      const percentage = totalProblems > 0 ? Math.round((totalSolved / totalProblems) * 100) : 0;

      return {
        percentage,
        totalSolved,
        totalProblems,
        topicsCount: topics.length,
        progressText: `${totalSolved} / ${totalProblems} Problems`,
        isChecklist: false,
        isProblems: true
      };
    }

    const items = this.roadmapItems.filter(i => i.roadmapId === roadmapId);
    const totalCount = items.length;
    const completedCount = items.filter(i => i.completed).length;
    const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

    return {
      percentage,
      completedCount,
      totalCount,
      progressText: `${completedCount} / ${totalCount} completed`,
      isChecklist: true,
      isProblems: false
    };
  }

  // --- Seed Demo Data ---
  loadSeedData() {
    const today = getTodayDateString();

    // 1. Academic Timetable (College - Even Semester 2026-2027)
    this.academicTimetable = [...AMRITA_AIE_TIMETABLE];

    // 2. Career Timetable
    this.careerTimetable = [
      { id: 'car_1', day: 'Monday', startTime: '18:00', endTime: '19:30', activity: 'LeetCode Daily & Tree Problems', category: 'DSA', notes: 'Solve 2 Mediums' },
      { id: 'car_2', day: 'Monday', startTime: '20:30', endTime: '22:00', activity: 'Personal Tracker Development', category: 'Project', notes: 'Frontend implementation' },
      
      { id: 'car_3', day: 'Tuesday', startTime: '18:00', endTime: '19:30', activity: 'PyTorch & Neural Networks', category: 'ML', notes: 'Implement CNN from scratch' },
      { id: 'car_4', day: 'Tuesday', startTime: '20:30', endTime: '21:30', activity: 'Python AsyncIO Deep Dive', category: 'Python', notes: 'Event loops & coroutines' },
      
      { id: 'car_5', day: 'Wednesday', startTime: '18:00', endTime: '19:30', activity: 'Dynamic Programming Practice', category: 'DSA', notes: 'Knapsack & LCS variants' },
      { id: 'car_6', day: 'Wednesday', startTime: '20:30', endTime: '22:00', activity: 'Open Source Contribution', category: 'Open Source', notes: 'Fix issue in target repo' },
      
      { id: 'car_7', day: 'Thursday', startTime: '18:00', endTime: '19:30', activity: 'Graph Algorithms BFS/DFS', category: 'DSA', notes: 'Disjoint set union' },
      { id: 'car_8', day: 'Thursday', startTime: '20:30', endTime: '22:00', activity: 'Project Architecture & UI Polish', category: 'Project', notes: 'Responsive CSS layout' },

      { id: 'car_9', day: 'Friday', startTime: '18:00', endTime: '19:30', activity: 'Weekly LeetCode Contest Prep', category: 'DSA', notes: 'Timed mock contest' },

      { id: 'car_10', day: 'Saturday', startTime: '10:00', endTime: '13:00', activity: 'Fullstack Project Hack Session', category: 'Project', notes: 'Deep focus coding block' },
      { id: 'car_11', day: 'Saturday', startTime: '16:00', endTime: '18:00', activity: 'ML Model Training & Evaluation', category: 'ML', notes: 'Evaluate loss curves' },

      { id: 'car_12', day: 'Sunday', startTime: '10:00', endTime: '12:00', activity: 'Weekly Code Review & Clean up', category: 'Open Source', notes: 'Submit PR' },
      { id: 'car_13', day: 'Sunday', startTime: '17:00', endTime: '18:30', activity: 'Next Week Preparation & Review', category: 'Personal', notes: 'Plan sprint targets' }
    ];

    // 3. Daily Tasks (Today and recent days)
    this.tasks = [
      {
        id: 'task_demo_1',
        title: 'Solve LeetCode #102 Binary Tree Level Order Traversal',
        category: 'DSA',
        date: today,
        status: 'completed',
        priority: 'high',
        plannedDuration: 45,
        actualDuration: 40,
        notes: 'Solved using standard BFS queue',
        createdAt: new Date().toISOString(),
        completedAt: new Date().toISOString()
      },
      {
        id: 'task_demo_2',
        title: 'Complete OS Lab Assignment on Fork & Exec',
        category: 'Academic',
        date: today,
        status: 'completed',
        priority: 'high',
        plannedDuration: 60,
        actualDuration: 75,
        notes: 'Submitted on college portal',
        createdAt: new Date().toISOString(),
        completedAt: new Date().toISOString()
      },
      {
        id: 'task_demo_3',
        title: 'Refactor Tracker UI State & CSS Tokens',
        category: 'Project',
        date: today,
        status: 'pending',
        priority: 'medium',
        plannedDuration: 90,
        actualDuration: 0,
        notes: 'Check dark theme contrasts and mobile responsiveness',
        createdAt: new Date().toISOString(),
        completedAt: null
      },
      {
        id: 'task_demo_4',
        title: 'Read PyTorch Chapter 4: Convolutional Neural Networks',
        category: 'ML',
        date: today,
        status: 'pending',
        priority: 'low',
        plannedDuration: 45,
        actualDuration: 0,
        notes: 'Make notes on pooling layers',
        createdAt: new Date().toISOString(),
        completedAt: null
      },
      {
        id: 'task_demo_5',
        title: 'Submit pull request for docs fix',
        category: 'Open Source',
        date: addDays(today, -1),
        status: 'completed',
        priority: 'medium',
        plannedDuration: 30,
        actualDuration: 35,
        notes: 'Merged successfully!',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        completedAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'task_demo_6',
        title: 'Review Computer Networks Subnetting Notes',
        category: 'Academic',
        date: addDays(today, -1),
        status: 'completed',
        priority: 'medium',
        plannedDuration: 45,
        actualDuration: 50,
        notes: 'Practiced CIDR notation questions',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        completedAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'task_demo_7',
        title: 'Review AWS Cloud Practitioner notes',
        category: 'Certification',
        date: addDays(today, -2),
        status: 'completed',
        priority: 'low',
        plannedDuration: 60,
        actualDuration: 60,
        notes: 'Finished IAM and S3 security modules',
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        completedAt: new Date(Date.now() - 172800000).toISOString()
      }
    ];

    // 4. Realistic Activity Log for Heatmap visualization (Past 45 days with varying intensity)
    this.activities = [
      { id: 'act_today_1', date: today, title: 'Solved 2 LeetCode Tree Problems', category: 'DSA', duration: 45, quantity: '2 problems', notes: 'BFS & DFS', timestamp: new Date().toISOString() },
      { id: 'act_today_2', date: today, title: 'OS Fork System Calls Lab', category: 'Academic', duration: 75, quantity: '3 programs', notes: 'C language POSIX APIs', timestamp: new Date().toISOString() },
      
      { id: 'act_yest_1', date: addDays(today, -1), title: 'Open Source PR Contribution', category: 'Open Source', duration: 40, quantity: '1 PR', notes: 'Fixed markdown typos and links', timestamp: new Date().toISOString() },
      { id: 'act_yest_2', date: addDays(today, -1), title: 'Computer Networks CIDR Practice', category: 'Academic', duration: 60, quantity: '10 questions', notes: 'Subnet calculations', timestamp: new Date().toISOString() },

      { id: 'act_d2_1', date: addDays(today, -2), title: 'AWS Cloud Practitioner Modules', category: 'Certification', duration: 60, quantity: '2 modules', notes: 'Security & IAM', timestamp: new Date().toISOString() },
      { id: 'act_d2_2', date: addDays(today, -2), title: 'Binary Search Practice', category: 'DSA', duration: 90, quantity: '3 problems', notes: 'Rotated sorted array variants', timestamp: new Date().toISOString() },

      { id: 'act_d3_1', date: addDays(today, -3), title: 'Personal Tracker Frontend UI', category: 'Project', duration: 120, quantity: '4 components', notes: 'Built responsive layout', timestamp: new Date().toISOString() },
      { id: 'act_d4_1', date: addDays(today, -4), title: 'PyTorch Linear Models', category: 'ML', duration: 90, quantity: '1 notebook', notes: 'Gradient descent experiment', timestamp: new Date().toISOString() },
      { id: 'act_d4_2', date: addDays(today, -4), title: 'DSA Linked Lists', category: 'DSA', duration: 45, quantity: '2 problems', notes: 'Reversal and cycle detection', timestamp: new Date().toISOString() },

      { id: 'act_d5_1', date: addDays(today, -5), title: 'Operating Systems Scheduling', category: 'Academic', duration: 60, quantity: '1 lecture', notes: 'Round robin & SJF', timestamp: new Date().toISOString() },
      { id: 'act_d6_1', date: addDays(today, -6), title: 'Python Asyncio Task Queues', category: 'Python', duration: 75, quantity: '2 scripts', notes: 'Producer consumer pattern', timestamp: new Date().toISOString() },
      { id: 'act_d7_1', date: addDays(today, -7), title: 'LeetCode Weekly Contest', category: 'DSA', duration: 90, quantity: '3 problems', notes: 'Rank top 15%', timestamp: new Date().toISOString() },

      // Additional scattered activity across previous weeks
      { id: 'act_d9_1', date: addDays(today, -9), title: 'SQL Joins & Indexing Lab', category: 'Academic', duration: 90, quantity: '5 queries', notes: 'B-tree vs Hash index', timestamp: new Date().toISOString() },
      { id: 'act_d10_1', date: addDays(today, -10), title: 'Dynamic Programming 1D', category: 'DSA', duration: 120, quantity: '4 problems', notes: 'Climbing stairs & Coin change', timestamp: new Date().toISOString() },
      { id: 'act_d11_1', date: addDays(today, -11), title: 'Vite & Vanilla JS Architecture', category: 'Project', duration: 150, quantity: '6 files', notes: 'Full modular setup', timestamp: new Date().toISOString() },
      { id: 'act_d12_1', date: addDays(today, -12), title: 'Backpropagation Derivation', category: 'ML', duration: 60, quantity: '1 notebook', notes: 'Chain rule math', timestamp: new Date().toISOString() },
      { id: 'act_d14_1', date: addDays(today, -14), title: 'Graph DFS & Topological Sort', category: 'DSA', duration: 110, quantity: '3 problems', notes: 'Course Schedule I & II', timestamp: new Date().toISOString() },
      { id: 'act_d16_1', date: addDays(today, -16), title: 'Database Normalization', category: 'Academic', duration: 45, quantity: '3NF/BCNF', notes: 'Prepared exam notes', timestamp: new Date().toISOString() },
      { id: 'act_d18_1', date: addDays(today, -18), title: 'Python Decorators & Metaclasses', category: 'Python', duration: 80, quantity: '4 examples', notes: 'Advanced OOP', timestamp: new Date().toISOString() },
      { id: 'act_d20_1', date: addDays(today, -20), title: 'Dijkstra Shortest Path', category: 'DSA', duration: 95, quantity: '2 problems', notes: 'Network delay time', timestamp: new Date().toISOString() },
      { id: 'act_d22_1', date: addDays(today, -22), title: 'Fullstack Auth Exploration', category: 'Project', duration: 140, quantity: '1 module', notes: 'JWT & Session cookies', timestamp: new Date().toISOString() },
      { id: 'act_d25_1', date: addDays(today, -25), title: 'Convolutional Filters & Pooling', category: 'ML', duration: 90, quantity: '1 lab', notes: 'OpenCV image filtering', timestamp: new Date().toISOString() },
      { id: 'act_d28_1', date: addDays(today, -28), title: 'Heap & Priority Queue Practice', category: 'DSA', duration: 60, quantity: '2 problems', notes: 'Top K Frequent Elements', timestamp: new Date().toISOString() },
      { id: 'act_d32_1', date: addDays(today, -32), title: 'Operating Systems Deadlock Lab', category: 'Academic', duration: 75, quantity: 'Banker algorithm', notes: 'Resource allocation graph', timestamp: new Date().toISOString() }
    ];

    this.save();
  }

  // --- Reset All Data ---
  resetAllData() {
    this.tasks = [];
    this.academicTimetable = [];
    this.careerTimetable = [];
    this.activities = [];
    this.save();
  }

  // --- JSON Export and Import ---
  exportJSON() {
    const data = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      tasks: this.tasks,
      academicTimetable: this.academicTimetable,
      careerTimetable: this.careerTimetable,
      activities: this.activities
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `personal_tracker_backup_${getTodayDateString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  importJSON(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (Array.isArray(data.tasks)) this.tasks = data.tasks;
      if (Array.isArray(data.academicTimetable)) this.academicTimetable = data.academicTimetable;
      if (Array.isArray(data.careerTimetable)) this.careerTimetable = data.careerTimetable;
      if (Array.isArray(data.activities)) this.activities = data.activities;
      this.save();
      return true;
    } catch (e) {
      console.error('Import failed', e);
      return false;
    }
  }
}

export const state = new StateStore();
