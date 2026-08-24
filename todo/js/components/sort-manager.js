/**
 * js/components/sort-manager.js
 * Task sorting logic
 */
class SortManager {
  constructor(taskManager, uiManager) {
    this.taskManager = taskManager;
    this.uiManager = uiManager;
  }

  init() {
    const btn = $('#sort-btn');
    btn?.addEventListener('click', () => ModalHandler.open('sort-modal'));

    $$('.sort-option').forEach(option => {
      option.addEventListener('click', e => this.handleSort(e));
    });
  },

  handleSort(e) {
    const sortType = e.target.dataset.sort;
    const sorted = this.applySorting(this.taskManager.tasks, sortType);
    this.uiManager.renderTasks(sorted);
    ModalHandler.close('sort-modal');
    ToastHandler.show('Tasks sorted!', 'success');
  },

  applySorting(tasks, sortType) {
    const copy = [...tasks];

    switch (sortType) {
      case 'name-asc':
        return copy.sort((a, b) => a.text.localeCompare(b.text));
      case 'name-desc':
        return copy.sort((a, b) => b.text.localeCompare(a.text));
      case 'date-newest':
        return copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case 'date-oldest':
        return copy.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      case 'priority-high':
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return copy.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
      case 'completed':
        return copy.sort((a, b) => (a.completed ? 1 : 0) - (b.completed ? 1 : 0));
      default:
        return copy;
    }
  }
};

window.SortManager = SortManager;
