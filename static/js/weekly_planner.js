document.addEventListener('DOMContentLoaded', () => {
    const calendar = document.getElementById('calendar');
    const taskInput = document.createElement('input');
    const addTaskButton = document.createElement('button');
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    let weeklyTasks = JSON.parse(localStorage.getItem('weeklyTasks')) || {};
    let selectedDay = null;

    function saveWeeklyTasks() {
        localStorage.setItem('weeklyTasks', JSON.stringify(weeklyTasks));
    }

    function createTaskInputArea() {
        const taskInputContainer = document.createElement('div');
        taskInputContainer.className = 'task-input-container';
        
        taskInput.type = 'text';
        taskInput.placeholder = 'Enter task for selected day';
        taskInput.className = 'form-control neon-input';
        
        addTaskButton.textContent = 'Add Task';
        addTaskButton.className = 'btn btn-neon';
        
        taskInputContainer.appendChild(taskInput);
        taskInputContainer.appendChild(addTaskButton);
        
        return taskInputContainer;
    }

    function addTaskToDay(date, taskText) {
        if (!taskText.trim()) return;
        
        if (!weeklyTasks[date]) {
            weeklyTasks[date] = [];
        }
        
        weeklyTasks[date].push({
            text: taskText,
            completed: false,
            timestamp: new Date().toISOString()
        });
        
        saveWeeklyTasks();
        renderTasksForDay(date);
        updateTaskPreview(date);
        taskInput.value = '';
    }

    function renderTasksForDay(date) {
        const dayElement = document.querySelector(`.calendar-day[data-date="${date}"]`);
        if (!dayElement) return;
        
        const tasksContainer = dayElement.querySelector('.day-tasks');
        
        tasksContainer.innerHTML = '';
        
        if (weeklyTasks[date] && weeklyTasks[date].length > 0) {
            weeklyTasks[date].forEach((task, index) => {
                const taskElement = document.createElement('div');
                taskElement.className = 'weekly-task';
                taskElement.innerHTML = `
                    <span>${task.text}</span>
                    <button onclick="deleteTask('${date}', ${index})">🗑️</button>
                `;
                tasksContainer.appendChild(taskElement);
            });
        } else {
            // If no tasks, add a placeholder message
            const emptyMessage = document.createElement('div');
            emptyMessage.className = 'weekly-task empty-task';
            emptyMessage.textContent = 'No tasks for this day. Click to add one!';
            tasksContainer.appendChild(emptyMessage);
        }
    }

    function updateTaskPreview(date) {
        const dayElement = document.querySelector(`.calendar-day[data-date="${date}"]`);
        if (!dayElement) return;
        
        // Remove existing preview elements
        const existingPreview = dayElement.querySelector('.task-preview');
        if (existingPreview) existingPreview.remove();
        
        const existingCount = dayElement.querySelector('.task-count');
        if (existingCount) existingCount.remove();
        
        if (weeklyTasks[date] && weeklyTasks[date].length > 0) {
            // Add task count badge
            const taskCount = document.createElement('div');
            taskCount.className = 'task-count';
            taskCount.textContent = weeklyTasks[date].length;
            dayElement.appendChild(taskCount);
            
            // Add preview of first task
            const taskPreview = document.createElement('div');
            taskPreview.className = 'task-preview';
            taskPreview.textContent = weeklyTasks[date][0].text;
            dayElement.appendChild(taskPreview);
        }
    }

    function addCollapseButton(dayElement) {
        // Remove existing collapse button if it exists
        const existingButton = dayElement.querySelector('.collapse-button');
        if (existingButton) existingButton.remove();
        
        const collapseButton = document.createElement('button');
        collapseButton.className = 'collapse-button';
        collapseButton.innerHTML = '✕';
        collapseButton.setAttribute('aria-label', 'Collapse');
        collapseButton.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent event from bubbling to the day element
            collapseDay();
        });
        
        dayElement.appendChild(collapseButton);
    }

    function collapseDay() {
        document.querySelectorAll('.calendar-day').forEach(day => {
            day.classList.remove('selected');
        });
        selectedDay = null;
    }

    window.deleteTask = function(date, index) {
        event.stopPropagation(); // Prevent the calendar day from being selected
        weeklyTasks[date].splice(index, 1);
        saveWeeklyTasks();
        renderTasksForDay(date);
        updateTaskPreview(date);
    }

    function selectDay(dayElement) {
        // If the day is already selected, do nothing
        if (dayElement.classList.contains('selected')) return;
        
        // Remove previous selection
        collapseDay();
        
        // Add selection to clicked day
        dayElement.classList.add('selected');
        selectedDay = dayElement.getAttribute('data-date');
        
        // Add collapse button to the selected day
        addCollapseButton(dayElement);
        
        taskInput.focus();
    }

    function generateCalendar(month, year) {
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();

        let calendarHTML = `
            <div class="calendar-header neon-text">
                ${new Date(year, month).toLocaleString('default', { month: 'long' })} ${year}
            </div>
            <div class="calendar-grid">
        `;

        // Add days of the month in a 3-column grid
        for (let day = 1; day <= daysInMonth; day++) {
            const dateString = `${year}-${month + 1}-${day}`;
            calendarHTML += `
                <div class="calendar-day" data-date="${dateString}">
                    <span class="day-number">${day}</span>
                    <div class="day-tasks"></div>
                </div>
            `;
        }

        calendarHTML += '</div>';
        calendar.innerHTML = calendarHTML;

        // Add click events to days and render existing tasks
        const dayElements = document.querySelectorAll('.calendar-day');
        dayElements.forEach(dayElement => {
            const date = dayElement.getAttribute('data-date');
            
            // Render tasks for this day
            renderTasksForDay(date);
            
            // Add task preview for collapsed state
            updateTaskPreview(date);
            
            // Add click event to select day
            dayElement.addEventListener('click', () => {
                selectDay(dayElement);
            });
        });

        // If there's a stored selected day, try to select it again
        if (selectedDay) {
            const savedDayElement = document.querySelector(`.calendar-day[data-date="${selectedDay}"]`);
            if (savedDayElement) {
                selectDay(savedDayElement);
            }
        }
    }

    // Add task input area
    const taskInputArea = createTaskInputArea();
    calendar.parentNode.insertBefore(taskInputArea, calendar);

    // Event listener for adding tasks
    addTaskButton.addEventListener('click', () => {
        const selectedDay = document.querySelector('.calendar-day.selected');
        if (selectedDay) {
            const date = selectedDay.getAttribute('data-date');
            addTaskToDay(date, taskInput.value);
        } else {
            alert('Please select a day first');
        }
    });

    // Allow pressing Enter to add task
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const selectedDay = document.querySelector('.calendar-day.selected');
            if (selectedDay) {
                const date = selectedDay.getAttribute('data-date');
                addTaskToDay(date, taskInput.value);
            } else {
                alert('Please select a day first');
            }
        }
    });
    
    // Add document click handler to collapse when clicking outside
    document.addEventListener('click', (event) => {
        // If there's a selected day and the click was outside the calendar and task input
        const selectedDay = document.querySelector('.calendar-day.selected');
        const isClickOutside = !(
            event.target.closest('.calendar-day') || 
            event.target.closest('.task-input-container')
        );
        
        if (selectedDay && isClickOutside) {
            collapseDay();
        }
    });
    
    generateCalendar(currentMonth, currentYear);
});