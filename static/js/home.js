// Task management functionality
document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('taskForm');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');
    const completedList = document.getElementById('completedList');

    // Load tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Render tasks
    const renderTasks = () => {
        taskList.innerHTML = '';
        completedList.innerHTML = '';
        
        tasks.forEach((task, index) => {
            const taskElement = document.createElement('div');
            taskElement.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            taskElement.innerHTML = `
                <span class="task-text">${task.title}</span>
                <div class="task-actions">
                    <button onclick="toggleTask(${index})">
                        ${task.completed ? '↩️' : '✓'}
                    </button>
                    <button onclick="deleteTask(${index})">🗑️</button>
                </div>
            `;
            
            if (task.completed) {
                completedList.appendChild(taskElement);
            } else {
                taskList.appendChild(taskElement);
            }
        });
        
        // Save to localStorage
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Add new task
    window.addTask = (title) => {
        tasks.push({
            title,
            completed: false,
            timestamp: new Date().toISOString()
        });
        renderTasks();
    };

    // Toggle task completion
    window.toggleTask = (index) => {
        tasks[index].completed = !tasks[index].completed;
        renderTasks();
    };

    // Delete task
    window.deleteTask = (index) => {
        tasks.splice(index, 1);
        renderTasks();
    };

    // Form submission
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = taskInput.value.trim();
        if (title) {
            addTask(title);
            taskInput.value = '';
        }
    });

    // Initial render
    renderTasks();
});

// Removed visibility JS as nav links should be visible by default