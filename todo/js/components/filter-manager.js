/**
 * js/components/filter-manager.js
 * Task filtering logic
 */
class FilterManager {
  constructor(taskManager, uiManager) {
    this.taskManager = taskManager;
    this.uiManager = uiManager;
    this.currentFilter = 'all';
  }

  init() {
    $$('.filter-btn').forEach(btn => {
      btn.addEventListener('click', e => this.handleFilter(e));
    });
  },

  handleFilter(e) {
    const btn = e.currentTarget;
    const filter = btn.dataset.filter;

    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    this.currentFilter = filter;
    const filtered = this.applyFilter(this.taskManager.tasks, filter);
    this.uiManager.renderTasks(filtered);
  },

  applyFilter(tasks, filter) {
    switch (filter) {
      case 'active':
        return tasks.filter(t => !t.completed);
      case 'completed':
        return tasks.filter(t => t.completed);
      case 'priority-high':
        return tasks.filter(t => t.priority === 'high');
      case 'priority-medium':
        return tasks.filter(t => t.priority === 'medium');
      case 'priority-low':
        return tasks.filter(t => t.priority === 'low');
      default:
        return tasks;
    }
  }
};

window.FilterManager = FilterManager;
