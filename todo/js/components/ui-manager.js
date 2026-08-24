/**
 * js/components/ui-manager.js
 * UI rendering and management
 */
class UIManager {
  constructor(taskManager) {
    this.taskManager = taskManager;
    this.taskList = $('#task-list');
    this.taskForm = $('#task-form');
    this.taskInput = $('#task-input');
    this.prioritySelect = $('#priority-select');
    this.categorySelect = $('#category-select');
    this.formError = $('#form-error');
  }

  init() {
    this.attachEventListeners();
    this.renderTasks(this.taskManager.tasks);
    this.updateStats();
  },

  attachEventListeners() {
    this.taskForm?.addEventListener('submit', e => this.handleAddTask(e));
    
    DOMUtil.delegate(this.taskList, 'change', 'input[type="checkbox"]', e => {
      this.handleToggleTask(e.target.closest('.task-item'));
    });

    DOMUtil.delegate(this.taskList, 'click', '.task-action-btn.edit', e => {
      this.handleEditTask(e.target.closest('.task-item'));
    });

    DOMUtil.delegate(this.taskList, 'click', '.task-action-btn.delete', e => {
      this.handleDeleteTask(e.target.closest('.task-item'));
    });
  },

  handleAddTask(e) {
    e.preventDefault();
    const text = this.taskInput.value.trim();
    const priority = this.prioritySelect.value;
    const category = this.categorySelect.value;

    this.formError.textContent = '';

    const validation = InputValidator.validateTaskInput(text);
    if (!validation.valid) {
      this.formError.textContent = validation.error;
      DOMUtil.addClass(this.taskForm, 'shake');
      setTimeout(() => DOMUtil.removeClass(this.taskForm, 'shake'), 500);
      return;
    }

    const dupValidation = InputValidator.validateDuplicate(text, this.taskManager.tasks);
    if (!dupValidation.valid) {
      this.formError.textContent = dupValidation.error;
      return;
    }

    this.taskManager.addTask(text, priority, category);
    this.taskInput.value = '';
    this.renderTasks(this.taskManager.tasks);
    this.updateStats();
    ToastHandler.show('Task added successfully!', 'success');
  },

  handleToggleTask(taskEl) {
    const taskId = taskEl.dataset.id;
    this.taskManager.toggleTask(taskId);
    this.renderTasks(this.taskManager.tasks);
    this.updateStats();
  },

  handleEditTask(taskEl) {
    const taskId = taskEl.dataset.id;
    const task = this.taskManager.tasks.find(t => t.id === taskId);
    if (!task) return;

    const editInput = $('#edit-input');
    const editPriority = $('#edit-priority');
    const editCategory = $('#edit-category');

    editInput.value = task.text;
    editPriority.value = task.priority;
    editCategory.value = task.category;

    const editForm = $('#edit-form');
    editForm.onsubmit = e => {
      e.preventDefault();
      this.taskManager.updateTask(taskId, {
        text: editInput.value,
        priority: editPriority.value,
        category: editCategory.value
      });
      this.renderTasks(this.taskManager.tasks);
      this.updateStats();
      ModalHandler.close('edit-modal');
      ToastHandler.show('Task updated!', 'success');
    };

    ModalHandler.open('edit-modal');
  },

  handleDeleteTask(taskEl) {
    const taskId = taskEl.dataset.id;
    this.taskManager.deleteTask(taskId);
    this.renderTasks(this.taskManager.tasks);
    this.updateStats();
    ToastHandler.show('Task deleted', 'info');
  },

  renderTasks(tasks) {
    if (tasks.length === 0) {
      this.taskList.innerHTML = `
        <div class="empty-state" aria-hidden="true">
          <span class="empty-icon">📝</span>
          <p>No tasks yet. Add one to get started! 🚀</p>
        </div>
      `;
      return;
    }

    this.taskList.innerHTML = tasks.map(task => `
      <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}" role="listitem">
        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} />
        <div class="task-content">
          <span class="task-text">${this.escapeHtml(task.text)}</span>
          <div class="task-meta">
            <span class="task-priority badge badge-priority-${task.priority}">
              ${FormatUtil.getPriorityIcon(task.priority)} ${FormatUtil.getPriorityLabel(task.priority)}
            </span>
            <span class="task-category badge badge-category">
              ${FormatUtil.getCategoryEmoji(task.category)} ${task.category}
            </span>
            <span class="task-date text-muted">
              ${FormatUtil.formatDate(task.createdAt)}
            </span>
          </div>
        </div>
        <div class="task-actions">
          <button class="task-action-btn edit" aria-label="Edit task" title="Edit">✏️</button>
          <button class="task-action-btn delete" aria-label="Delete task" title="Delete">🗑️</button>
        </div>
      </div>
    `).join('');
  },

  updateStats() {
    const stats = this.taskManager.getStats();
    $('#total-count').textContent = stats.total;
    $('#active-count').textContent = stats.active;
    $('#completed-count').textContent = stats.completed;
    $('#high-priority-count').textContent = stats.highPriority;

    $$('.filter-btn[data-filter="all"] .badge')[0].textContent = stats.total;
    $$('.filter-btn[data-filter="active"] .badge')[0].textContent = stats.active;
    $$('.filter-btn[data-filter="completed"] .badge')[0].textContent = stats.completed;
  },

  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }
};

window.UIManager = UIManager;
