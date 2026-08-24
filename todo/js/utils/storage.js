/**
 * js/utils/storage.js
 * LocalStorage wrapper with JSON support
 */
const StorageUtil = {
  KEY_TASKS: 'taskflow_tasks',
  KEY_THEME: 'taskflow_theme',
  
  getTasks() {
    try {
      const data = localStorage.getItem(this.KEY_TASKS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading tasks:', error);
      return [];
    }
  },

  saveTasks(tasks) {
    try {
      localStorage.setItem(this.KEY_TASKS, JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error('Error saving tasks:', error);
      return false;
    }
  },

  getTheme() {
    return localStorage.getItem(this.KEY_THEME) || 'dark';
  },

  setTheme(theme) {
    localStorage.setItem(this.KEY_THEME, theme);
  },

  clearAll() {
    try {
      localStorage.removeItem(this.KEY_TASKS);
      return true;
    } catch (error) {
      console.error('Error clearing tasks:', error);
      return false;
    }
  }
};

window.StorageUtil = StorageUtil;
