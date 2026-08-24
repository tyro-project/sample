/**
 * js/components/search-manager.js
 * Task search functionality
 */
class SearchManager {
  constructor(taskManager, uiManager) {
    this.taskManager = taskManager;
    this.uiManager = uiManager;
    this.searchInput = $('#search-input');
    this.clearBtn = $('#clear-search-btn');
  }

  init() {
    this.searchInput?.addEventListener('input', debounce(e => this.handleSearch(e), 300));
    this.clearBtn?.addEventListener('click', () => this.clear());
  },

  handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();

    if (query.length === 0) {
      this.clearBtn.setAttribute('hidden', '');
      this.uiManager.renderTasks(this.taskManager.tasks);
      return;
    }

    this.clearBtn.removeAttribute('hidden');
    const results = this.taskManager.tasks.filter(t =>
      t.text.toLowerCase().includes(query)
    );

    this.uiManager.renderTasks(results);
  },

  clear() {
    this.searchInput.value = '';
    this.clearBtn.setAttribute('hidden', '');
    this.uiManager.renderTasks(this.taskManager.tasks);
  }
};

window.SearchManager = SearchManager;
