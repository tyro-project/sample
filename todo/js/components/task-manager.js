/**
 * js/components/task-manager.js
 * Core task management logic
 */
class TaskManager {
  constructor() {
    this.tasks = StorageUtil.getTasks();
  }

  addTask(text, priority = 'medium', category = 'personal') {
    const task = {
      id: Date.now().toString(),
      text,
      priority,
      category,
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.tasks.unshift(task);
    this.save();
    return task;
  },

  deleteTask(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
  },

  toggleTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.save();
    }
  },

  updateTask(id, updates) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      Object.assign(task, updates);
      this.save();
    }
  },

  clearCompleted() {
    const beforeCount = this.tasks.length;
    this.tasks = this.tasks.filter(t => !t.completed);
    const cleared = beforeCount - this.tasks.length;
    this.save();
    return cleared;
  },

  getStats() {
    return {
      total: this.tasks.length,
      active: this.tasks.filter(t => !t.completed).length,
      completed: this.tasks.filter(t => t.completed).length,
      highPriority: this.tasks.filter(t => t.priority === 'high').length
    };
  },

  save() {
    StorageUtil.saveTasks(this.tasks);
  }
}

window.TaskManager = TaskManager;
