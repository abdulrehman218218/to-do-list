# ✨ Lumina Todo — Elegant Task Manager with Dark/Light Mode

Lumina Todo is a beautifully crafted, feature-rich to-do list web application. It helps you organize daily tasks with a sleek interface, real-time statistics, persistent local storage, and a seamless dark/light theme toggle. Built with pure HTML, CSS, and JavaScript — no external dependencies required.

## 🚀 Live Demo

Open the `index.html` file directly in any modern browser to start managing your tasks instantly.

---

## ✨ Key Features

- ✅ **Complete Task Management** — Add, complete, and delete tasks with smooth animations.
- 🌓 **Dark / Light Mode** — Toggle between elegant light and dark themes; preference saved in browser.
- 🧹 **Clear Completed Tasks** — Remove all completed tasks with a single click.
- 🔍 **Smart Filtering** — View All, Active, or Completed tasks using intuitive filter buttons.
- 💾 **Local Storage Persistence** — Your tasks remain saved even after closing the browser.
- 📊 **Live Task Statistics** — Real-time counter showing pending and completed tasks.
- 📱 **Fully Responsive** — Optimized for desktop, tablet, and mobile devices.
- ⚡ **Keyboard Shortcut** — Press `Enter` to quickly add new tasks.
- 🎨 **Smooth Animations** — Subtle hover effects, fade-ins, and micro-interactions.

---

## 🛠️ Built With

- **HTML5** — Semantic structure
- **CSS3** — Modern flexbox, CSS variables, gradients, and custom properties
- **JavaScript (ES6+)** — Dynamic DOM manipulation, event handling, and local storage API

No frameworks, no libraries — just vanilla web technologies for maximum performance and simplicity.

---

## 📁 Project Structure
lumina-todo/
│
├── index.html # Main application file (HTML + CSS + JS)
├── README.md # Project documentation
└── (no additional files needed)

text

---

## 🧩 How to Use

1. **Add a Task**  
   Type your task in the input field and click the `+ Add task` button or press `Enter`.

2. **Mark as Complete**  
   Click the checkbox next to any task to toggle its completion status.

3. **Delete a Task**  
   Click the `✕` button on any task to remove it permanently.

4. **Filter Tasks**  
   Use the filter buttons (`All`, `Active`, `Completed`) to focus on specific task states.

5. **Clear Completed**  
   Click `Clear completed` to remove all finished tasks at once.

6. **Toggle Theme**  
   Click the `🌙 Dark` / `☀️ Light` button in the header to switch between visual themes.

---

## 🎨 Theme Customization

Lumina Todo uses CSS custom properties (variables) to define colors, backgrounds, and borders for both light and dark modes. The theme preference is saved in `localStorage` and persists across sessions.

You can easily extend or modify the color schemes by editing the `:root` and `body.dark` CSS blocks.

---

## 📦 Local Storage Keys

The app stores two pieces of data in your browser's local storage:

| Key                 | Description                         |
|---------------------|-------------------------------------|
| `lumina_todo_tasks` | JSON array of all tasks (id, text, completed) |
| `lumina_theme`      | String: `"light"` or `"dark"`       |

---

## 🧪 Testing & Browser Support

Tested successfully on:

- ✅ Google Chrome (latest)
- ✅ Mozilla Firefox (latest)
- ✅ Safari (latest)
- ✅ Microsoft Edge (latest)
- ✅ Mobile browsers (iOS Safari, Android Chrome)

---

## 💡 Future Enhancements (Ideas)

- ✏️ Edit existing tasks inline  
- 📅 Due dates & reminders  
- 🔔 Push notifications  
- 📤 Export / Import tasks as JSON  
- 🏷️ Task categories or tags  
- 📈 Productivity insights (charts)

---

## 🤝 Contributing

This is a front-end practice project. Feel free to fork, modify, and enhance it. If you find bugs or have suggestions, open an issue or submit a pull request.

---

## 📄 License

MIT License — free to use, modify, and distribute for personal or commercial projects.

---

## 👨‍💻 Author

Created with ❤️ as a modern, functional to-do list demonstration. Perfect for learning DOM manipulation, local storage, and theme toggling.

---

## 🌟 Acknowledgments

- Inspiration from minimal productivity apps
- Icons and UI patterns from modern design systems
- Smooth CSS transitions and micro-interactions

---

**Get organized, stay productive, and enjoy the flow.** ✨
