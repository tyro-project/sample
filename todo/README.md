# 📋 TaskFlow - To-Do List Application

A modern, feature-rich to-do list application built with vanilla HTML5, CSS3, and JavaScript.

## ✨ Features

- ✅ **Add Tasks** - Create new tasks with priority and category
- ✏️ **Edit Tasks** - Update task details
- ❌ **Delete Tasks** - Remove tasks
- 📂 **Categories** - Organize by Work, Personal, Shopping, Health, Education
- 🔴 **Priorities** - Set Low, Medium, or High priority
- 🔍 **Search** - Real-time task search
- 🔽 **Filter** - Filter by status (All, Active, Completed) or priority
- ↕️ **Sort** - Multiple sorting options
- 📊 **Statistics** - View task counts and metrics
- 🎨 **Dark/Light Mode** - Toggle theme
- 💾 **LocalStorage** - Automatic task persistence
- 📱 **Responsive** - Mobile-friendly design
- ⌨️ **Keyboard Shortcuts** - Ctrl/Cmd + K for search

## 🚀 Quick Start

```bash
# Clone the repository
git clone <repo-url>
cd todo-app

# Open in browser
open index.html
# or
python3 -m http.server 8000
```

## 📁 Project Structure

\`\`\`
todo/
├── index.html
├── js/
│   ├── utils/           (Storage, DOM, Format, Debounce)
│   ├── validators/      (Input validation)
│   ├── handlers/        (Theme, Modal, Toast)
│   └── components/      (Task, UI, Filter, Search, Sort, Stats)
├── styles/
│   ├── base/           (Reset, Variables, Typography, Global)
│   ├── themes/         (Dark, Light)
│   ├── components/     (Buttons, Inputs, Badges, Modals, Toast)
│   ├── sections/       (Header, Input, Filters, Task List, Stats)
│   └── utilities/      (Animations, Helpers, Responsive)
├── tests/              (Unit tests)
├── docs/               (Documentation)
└── README.md
\`\`\`

## 🎯 Usage

### Add a Task
1. Enter task name in input field
2. Select priority (Low, Medium, High)
3. Select category (Work, Personal, Shopping, Health, Education)
4. Click "Add Task" or press Enter

### Manage Tasks
- **Mark Complete**: Click checkbox next to task
- **Edit**: Click ✏️ icon
- **Delete**: Click 🗑️ icon
- **Search**: Use search bar (Ctrl/Cmd + K)
- **Filter**: Click filter buttons
- **Sort**: Click "Sort" button

### Keyboard Shortcuts
- `Enter` - Add task (from input field)
- `Ctrl/Cmd + K` - Focus search
- `Escape` - Close modals

## 💾 Data Storage

All tasks are automatically saved to browser's LocalStorage. Data persists across browser sessions.

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📚 Learning Outcomes

After building this project, you'll understand:
- DOM manipulation with vanilla JavaScript
- Event handling and delegation
- LocalStorage API
- CSS Flexbox and Grid
- Responsive web design
- Form validation
- Component architecture
- State management patterns

## 🚀 Future Enhancements

- [ ] Drag-and-drop reordering
- [ ] Due dates and reminders
- [ ] Task categories with colors
- [ ] Analytics dashboard
- [ ] Export to CSV/PDF
- [ ] Backend sync
- [ ] Collaboration features

## 📄 License

MIT - Free to use and modify

## 🙋 Support

For issues and feature requests, please open an issue on GitHub.

---

Built with ❤️ using vanilla JavaScript
