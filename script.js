const taskList = document.getElementById("task-list");
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const timeInput = document.getElementById("time-input");
const priorityInput = document.getElementById("priority-select");
const searchInput = document.getElementById("search-input");
const filterStatus = document.getElementById("filter-status");
const statusText = document.getElementById("status-text");
const progressBar = document.getElementById("progress");
const themeToggle = document.getElementById("theme-toggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  let filteredTasks = tasks.filter(task => {
    const matchText = task.text.toLowerCase().includes(searchInput.value.toLowerCase());
    const matchStatus =
      filterStatus.value === "all" ||
      (filterStatus.value === "completed" && task.completed) ||
      (filterStatus.value === "pending" && !task.completed);
    return matchText && matchStatus;
  });

  let completedCount = 0;

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `${task.priority} ${task.completed ? "done" : ""}`;

    if (task.completed) completedCount++;

    li.innerHTML = `
      <div class="task-info">
        <strong>${task.text}</strong>
        <small>📅 ${task.date} ⏰ ${task.time}</small>
      </div>
      <div class="task-actions">
        <button onclick="toggleTask(${index})">✅</button>
        <button onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">🗑️</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  statusText.innerText = `${completedCount} of ${tasks.length} tasks completed`;
  progressBar.style.width = tasks.length ? `${(completedCount / tasks.length) * 100}%` : "0%";
}

function addTask() {
  const text = taskInput.value.trim();
  const date = dateInput.value;
  const time = timeInput.value;
  const priority = priorityInput.value;

  if (!text || !date || !time) return alert("Please fill all fields");

  tasks.push({ text, date, time, priority, completed: false });
  taskInput.value = "";
  dateInput.value = "";
  timeInput.value = "";

  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newText = prompt("Edit task:", tasks[index].text);
  if (newText) {
    tasks[index].text = newText;
    saveTasks();
    renderTasks();
  }
}

function deleteTask(index) {
  if (confirm("Delete this task?")) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
}

searchInput.addEventListener("input", renderTasks);
filterStatus.addEventListener("change", renderTasks);
document.getElementById("add-btn").addEventListener("click", addTask);
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

renderTasks();
