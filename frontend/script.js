// Address of the Spring Boot backend
const API_URL = "http://localhost:8080/api/tasks";

// allTasks always holds the ORIGINAL list from the backend (never changed by filters)
let allTasks = [];
let currentFilter = "all";
let searchText = "";

// ---------- Page elements ----------
const taskListEl = document.getElementById("taskList");
const messageEl = document.getElementById("message");
const formEl = document.getElementById("taskForm");
const searchInput = document.getElementById("searchInput");

// ---------- Messages ----------
function showMessage(text) {
    messageEl.textContent = text;
    messageEl.hidden = false;
}

function hideMessage() {
    messageEl.hidden = true;
}

// ---------- Load tasks: GET /api/tasks ----------
async function loadTasks() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Server returned " + response.status);
        }
        allTasks = await response.json(); // JSON text -> JavaScript array
        hideMessage();
    } catch (error) {
        showMessage("Cannot reach the backend. Please make sure the Spring Boot server is running on port 8080.");
        allTasks = [];
    }
    displayTasks();
    updateStatistics();
}

// ---------- Show tasks (applies filter + search on a COPY) ----------
function displayTasks() {
    const visibleTasks = searchTasks(filterTasks(allTasks));
    taskListEl.innerHTML = "";

    if (visibleTasks.length === 0) {
        const empty = document.createElement("p");
        empty.className = "card empty";
        empty.textContent = "No tasks to show.";
        taskListEl.appendChild(empty);
        return;
    }

    visibleTasks.forEach(function (task) {
        taskListEl.appendChild(createTaskCard(task));
    });
}

// Builds one task card using textContent (safe: user text is never treated as HTML)
function createTaskCard(task) {
    const card = document.createElement("article");
    card.className = "card task-card" + (task.completed ? " completed" : "");

    const info = document.createElement("div");
    info.className = "task-info";

    const title = document.createElement("p");
    title.className = "task-title";
    title.textContent = task.title;

    const meta = document.createElement("div");
    meta.className = "task-meta";

    const subject = document.createElement("span");
    subject.className = "badge";
    subject.textContent = task.subject || "Other";

    const priority = document.createElement("span");
    const priorityName = task.priority || "Medium";
    priority.className = "badge " + priorityName;
    priority.textContent = priorityName;

    const due = document.createElement("span");
    due.textContent = "Due: " + (task.dueDate ? task.dueDate : "No due date");

    const status = document.createElement("span");
    status.className = task.completed ? "status-done" : "";
    status.textContent = task.completed ? "Completed" : "Pending";

    meta.append(subject, priority, due, status);
    info.append(title, meta);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.className = "btn";
    toggleBtn.textContent = task.completed ? "Undo" : "Complete";
    toggleBtn.addEventListener("click", function () {
        toggleTaskStatus(task.id, !task.completed);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-danger";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
        deleteTask(task.id);
    });

    actions.append(toggleBtn, deleteBtn);
    card.append(info, actions);
    return card;
}

// ---------- Add task: POST /api/tasks ----------
async function addTask(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    if (title === "") {
        showMessage("Please enter a task title.");
        return;
    }

    const newTask = {
        title: title,
        subject: document.getElementById("subject").value,
        priority: document.getElementById("priority").value,
        dueDate: document.getElementById("dueDate").value || null
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newTask) // JavaScript object -> JSON text
        });
        if (!response.ok) {
            throw new Error("Server returned " + response.status);
        }
        formEl.reset();
        await loadTasks();
    } catch (error) {
        showMessage("Could not add the task. Is the backend running?");
    }
}

// ---------- Complete / Undo: PUT /api/tasks/{id} ----------
async function toggleTaskStatus(id, completed) {
    try {
        const response = await fetch(API_URL + "/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ completed: completed })
        });
        if (!response.ok) {
            throw new Error("Server returned " + response.status);
        }
        await loadTasks();
    } catch (error) {
        showMessage("Could not update the task. Is the backend running?");
    }
}

// ---------- Delete: DELETE /api/tasks/{id} ----------
async function deleteTask(id) {
    if (!confirm("Delete this task?")) {
        return;
    }
    try {
        const response = await fetch(API_URL + "/" + id, { method: "DELETE" });
        if (!response.ok) {
            throw new Error("Server returned " + response.status);
        }
        await loadTasks();
    } catch (error) {
        showMessage("Could not delete the task. Is the backend running?");
    }
}

// ---------- Statistics (calculated from the tasks array) ----------
function updateStatistics() {
    const total = allTasks.length;
    const completed = allTasks.filter(function (task) {
        return task.completed;
    }).length;
    const pending = total - completed;
    const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

    document.getElementById("statTotal").textContent = total;
    document.getElementById("statCompleted").textContent = completed;
    document.getElementById("statPending").textContent = pending;
    document.getElementById("statRate").textContent = rate + "%";
}

// ---------- Filter by status (returns a NEW array) ----------
function filterTasks(tasks) {
    if (currentFilter === "pending") {
        return tasks.filter(function (task) {
            return !task.completed;
        });
    }
    if (currentFilter === "completed") {
        return tasks.filter(function (task) {
            return task.completed;
        });
    }
    return tasks;
}

// ---------- Search by title (returns a NEW array) ----------
function searchTasks(tasks) {
    const text = searchText.trim().toLowerCase();
    if (text === "") {
        return tasks;
    }
    return tasks.filter(function (task) {
        return task.title.toLowerCase().includes(text);
    });
}

// ---------- Show today's date ----------
function showCurrentDate() {
    const today = new Date();
    document.getElementById("currentDate").textContent = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// ---------- Event listeners ----------
formEl.addEventListener("submit", addTask);

searchInput.addEventListener("input", function () {
    searchText = searchInput.value;
    displayTasks();
});

document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach(function (b) {
            b.classList.remove("active");
        });
        button.classList.add("active");
        displayTasks();
    });
});

// ---------- Start ----------
showCurrentDate();
loadTasks();
