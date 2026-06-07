const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const themeToggle = document.getElementById('theme-toggle');
const taskCount = document.getElementById('task-count');
const clearAllBtn = document.getElementById('clear-all-btn');


document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    initTheme();
});

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addTask(); });
clearAllBtn.addEventListener('click', clearAllTasks);
themeToggle.addEventListener('click', toggleTheme);

function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;

    createTaskElement(text, false);
    saveTasks();
    updatePendingCounter();
    taskInput.value = '';
}

function createTaskElement(text, isCompleted) {
    const li = document.createElement('li');
    if (isCompleted) li.classList.add('completed');

    
    li.innerHTML = `
        <div class="task-content-wrapper">
            <div class="custom-checkbox">
                <i class="fa-solid fa-check"></i>
            </div>
            <span class="task-text">${text}</span>
        </div>
        <button class="delete-btn" title="Delete Task">
            <i class="fa-solid fa-trash-can"></i>
        </button>
    `;

    
    li.querySelector('.task-content-wrapper').addEventListener('click', () => {
        li.classList.toggle('completed');
        saveTasks();
        updatePendingCounter();
    });

    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
        saveTasks();
        updatePendingCounter();
    });

    taskList.appendChild(li);
}

function updatePendingCounter() {
    const totalPending = document.querySelectorAll('#task-list li:not(.completed)').length;
    taskCount.innerText = `${totalPending} task${totalPending !== 1 ? 's' : ''} pending`;
}

function clearAllTasks() {
    if (confirm('Are you sure you want to clear all tasks?')) {
        taskList.innerHTML = '';
        saveTasks();
        updatePendingCounter();
    }
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#task-list li').forEach(li => {
        tasks.push({
            text: li.querySelector('.task-text').innerText,
            completed: li.classList.contains('completed')
        });
    });
    localStorage.setItem('premium-tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem('premium-tasks')) || [];
    savedTasks.forEach(task => createTaskElement(task.text, task.completed));
    updatePendingCounter();
}


function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
}