/**
 * js/components/stats-manager.js
 * Statistics management
 */
class StatsManager {
  constructor(taskManager) {
    this.taskManager = taskManager;
  }

  init() {
    const clearBtn = $('#clear-completed-btn');
    clearBtn?.addEventListener('click', () => this.handleClearCompleted());
    
    const infoBtn = $('#info-btn');
    infoBtn?.addEventListener('click', () => ModalHandler.open('info-modal'));
  },

  handleClearCompleted() {
    if (this.taskManager.tasks.filter(t => t.completed).length === 0) {
      ToastHandler.show('No completed tasks to clear', 'info');
      return;
    }

    const cleared = this.taskManager.clearCompleted();
    window.uiManager.renderTasks(this.taskManager.tasks);
    window.uiManager.updateStats();
    ToastHandler.show(`${cleared} completed task(s) cleared!`, 'success');
  }
};

window.StatsManager = StatsManager;
