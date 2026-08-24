/**
 * js/utils/format.js
 * Formatting utilities
 */
const FormatUtil = {
  formatDate(date) {
    const d = new Date(date);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (d.toDateString() === today.toDateString()) return 'Today';
    if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: d.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
    });
  },

  getPriorityIcon(priority) {
    const icons = {
      high: '🔴',
      medium: '🟡',
      low: '🟢'
    };
    return icons[priority] || '🟡';
  },

  getPriorityLabel(priority) {
    return priority.charAt(0).toUpperCase() + priority.slice(1);
  },

  getCategoryEmoji(category) {
    const emojis = {
      work: '💼',
      personal: '👤',
      shopping: '🛒',
      health: '❤️',
      education: '📚'
    };
    return emojis[category] || '📝';
  },

  truncate(text, length = 50) {
    if (text.length <= length) return text;
    return text.slice(0, length) + '...';
  }
};

window.FormatUtil = FormatUtil;
