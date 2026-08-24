/**
 * js/app.js
 * Application entry point
 */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme
  ThemeHandler.init();

  // Initialize task manager
  const taskManager = new TaskManager();
  window.taskManager = taskManager;

  // Initialize UI manager
  const uiManager = new UIManager(taskManager);
  window.uiManager = uiManager;
  uiManager.init();

  // Initialize feature managers
  const filterManager = new FilterManager(taskManager, uiManager);
  filterManager.init();

  const searchManager = new SearchManager(taskManager, uiManager);
  searchManager.init();

  const sortManager = new SortManager(taskManager, uiManager);
  sortManager.init();

  const statsManager = new StatsManager(taskManager);
  statsManager.init();

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      $('#search-input').focus();
    }
  });

  console.log('✅ TaskFlow initialized');
});
