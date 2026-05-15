// ---------- APP STATE ----------
let tasks = [];
let currentFilter = 'all';

// DOM elements
const todoListEl = document.getElementById('todoList');
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskStats = document.getElementById('taskStats');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const themeToggleBtn = document.getElementById('themeToggle');
const themeIconSpan = document.getElementById('themeIcon');
const themeTextSpan = document.getElementById('themeText');

// ---------- THEME TOGGLE ----------
function initTheme() {
    const savedTheme = localStorage.getItem('lumina_theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        themeIconSpan.textContent = '☀️';
        themeTextSpan.textContent = 'Light';
    } else {
        document.body.classList.remove('dark');
        themeIconSpan.textContent = '🌙';
        themeTextSpan.textContent = 'Dark';
    }
}

function toggleTheme() {
    if (document.body.classList.contains('dark')) {
        document.body.classList.remove('dark');
        localStorage.setItem('lumina_theme', 'light');
        themeIconSpan.textContent = '🌙';
        themeTextSpan.textContent = 'Dark';
    } else {
        document.body.classList.add('dark');
        localStorage.setItem('lumina_theme', 'dark');
        themeIconSpan.textContent = '☀️';
        themeTextSpan.textContent = 'Light';
    }
    // small re-render to keep freshness
    renderTodoList();
}

// ---------- STORAGE HELPERS ----------
function saveToLocalStorage() {
    localStorage.setItem('lumina_todo_tasks', JSON.stringify(tasks));
}

function loadFromLocalStorage() {
    const stored = localStorage.getItem('lumina_todo_tasks');
    if (stored) {
        try {
            let parsed = JSON.parse(stored);
            tasks = Array.isArray(parsed) ? parsed.filter(t => t && typeof t === 'object' && 'id' in t && 'text' in t && 'completed' in t) : [];
        } catch (e) { tasks = []; }
    }
    if (!tasks || tasks.length === 0) {
        // beautiful demo seeds
        tasks = [
            { id: Date.now() + 101, text: 'Design new dashboard', completed: false },
            { id: Date.now() + 102, text: 'Write weekly report', completed: true },
            { id: Date.now() + 103, text: 'Review pull requests', completed: false },
            { id: Date.now() + 104, text: 'Explore new productivity tools', completed: false }
        ];
        saveToLocalStorage();
    }
}

// update stats
function updateStats() {
    const total = tasks.length;
    const completedCount = tasks.filter(t => t.completed).length;
    const pendingCount = total - completedCount;
    if (total === 0) {
        taskStats.textContent = `✨ 0 tasks`;
    } else {
        taskStats.innerHTML = `${pendingCount} left · ${completedCount} done`;
    }
}

// render core list based on filter
function renderTodoList() {
    let filteredTasks = [];
    if (currentFilter === 'all') filteredTasks = [...tasks];
    else if (currentFilter === 'active') filteredTasks = tasks.filter(t => !t.completed);
    else filteredTasks = tasks.filter(t => t.completed);

    todoListEl.innerHTML = '';

    if (filteredTasks.length === 0) {
        const emptyLi = document.createElement('li');
        emptyLi.className = 'empty-message';
        let msg = '';
        if (tasks.length === 0) msg = '📋 No tasks yet. Start by adding something!';
        else if (currentFilter === 'active') msg = '🎯 No active tasks. Everything is complete! 🎉';
        else if (currentFilter === 'completed') msg = '🏆 No completed tasks. Mark some as done.';
        else msg = '✨ Your to-do list is peaceful and empty.';
        emptyLi.textContent = msg;
        todoListEl.appendChild(emptyLi);
        updateStats();
        return;
    }

    // render tasks with subtle staggered animation
    filteredTasks.forEach((task, idx) => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (task.completed) li.classList.add('completed-task');
        li.setAttribute('data-id', task.id);
        li.style.animationDelay = `${idx * 0.02}s`;

        const leftDiv = document.createElement('div');
        leftDiv.className = 'todo-left';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'todo-check';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', (e) => {
            e.stopPropagation();
            toggleComplete(task.id);
        });

        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = task.text;

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(textSpan);

        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.innerHTML = '✕';
        delBtn.setAttribute('aria-label', 'Delete task');
        delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteTaskById(task.id);
        });

        li.appendChild(leftDiv);
        li.appendChild(delBtn);
        todoListEl.appendChild(li);
    });
    updateStats();
}

// toggle complete handler
function toggleComplete(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveToLocalStorage();
        renderTodoList();
    }
}

function deleteTaskById(taskId) {
    tasks = tasks.filter(t => t.id !== taskId);
    saveToLocalStorage();
    renderTodoList();
}

// add new task with enhanced validation + haptic feedback
function addNewTask() {
    let rawText = taskInput.value.trim();
    if (rawText === '') {
        taskInput.style.transform = 'shake 0.3s ease';
        taskInput.style.borderColor = '#f97316';
        setTimeout(() => {
            taskInput.style.borderColor = 'var(--input-border)';
        }, 800);
        return;
    }
    if (rawText.length > 130) rawText = rawText.slice(0, 130);

    const newTask = {
        id: Date.now(),
        text: rawText,
        completed: false,
    };
    tasks.unshift(newTask);
    saveToLocalStorage();
    taskInput.value = '';
    taskInput.focus();
    // if current filter is completed but we add active, just re-render; user sees updated stats.
    renderTodoList();
    // auto-scroll to top of list
    if (todoListEl.firstChild) {
        todoListEl.scrollTop = 0;
    }
}

// clear completed tasks with micro-confetti effect (just visual delight)
function clearCompletedTasks() {
    const hasCompleted = tasks.some(t => t.completed);
    if (!hasCompleted) return;
    tasks = tasks.filter(task => !task.completed);
    saveToLocalStorage();
    renderTodoList();
    // optional little micro animation on button
    const clearBtn = clearCompletedBtn;
    clearBtn.style.transform = 'scale(0.95)';
    setTimeout(() => { clearBtn.style.transform = ''; }, 150);
}

function setFilter(filterType) {
    currentFilter = filterType;
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(btn => {
        const val = btn.getAttribute('data-filter');
        if (val === filterType) btn.classList.add('active');
        else btn.classList.remove('active');
    });
    renderTodoList();
}

// event bindings
function bindEvents() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const filterVal = btn.getAttribute('data-filter');
            if (filterVal === 'all') setFilter('all');
            else if (filterVal === 'active') setFilter('active');
            else if (filterVal === 'completed') setFilter('completed');
        });
    });

    addBtn.addEventListener('click', addNewTask);
    clearCompletedBtn.addEventListener('click', clearCompletedTasks);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addNewTask();
        }
    });
    themeToggleBtn.addEventListener('click', toggleTheme);
}

// cross-tab sync
function syncAcrossTabs() {
    window.addEventListener('storage', (e) => {
        if (e.key === 'lumina_todo_tasks') {
            const newData = localStorage.getItem('lumina_todo_tasks');
            if (newData) {
                try {
                    const parsed = JSON.parse(newData);
                    tasks = parsed.filter(t => t && typeof t === 'object');
                    renderTodoList();
                } catch (err) { }
            }
        }
        if (e.key === 'lumina_theme') {
            initTheme();
        }
    });
}

// initialize application
function init() {
    loadFromLocalStorage();
    initTheme();
    bindEvents();
    syncAcrossTabs();
    renderTodoList();
    taskInput.focus();
}

init();
