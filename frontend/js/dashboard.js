const API_URL = "http://localhost:5000/api/tasks";

const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

document.getElementById("userName").textContent =
  localStorage.getItem("userName") || "User";

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const taskMessage = document.getElementById("taskMessage");

const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const statusInput = document.getElementById("status");
const taskIdInput = document.getElementById("taskId");

const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

// API request helper
async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  const data = await response.json();

  if (response.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    window.location.href = "login.html";
    throw new Error("Please login again");
  }

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// Display message
function showMessage(message, color = "green") {
  taskMessage.textContent = message;
  taskMessage.style.color = color;
}

// Load tasks
async function loadTasks() {
  try {
    const tasks = await apiRequest(API_URL);

    taskList.innerHTML = "";

    if (tasks.length === 0) {
      taskList.textContent = "No tasks yet. Create your first task!";
      return;
    }

    tasks.forEach((task) => {
      const card = document.createElement("div");
      card.className = "task-card";

      const heading = document.createElement("h3");
      heading.textContent = task.title;

      const description = document.createElement("p");
      description.textContent = task.description || "No description";

      const status = document.createElement("span");
      status.className = "task-status";
      status.textContent = task.status;

      const actions = document.createElement("div");
      actions.className = "task-actions";

      const editBtn = document.createElement("button");
      editBtn.className = "edit-btn";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => editTask(task));

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => deleteTask(task._id));

      actions.append(editBtn, deleteBtn);
      card.append(heading, description, status, actions);
      taskList.appendChild(card);
    });
  } catch (error) {
    taskList.textContent = error.message;
  }
}

// Add or update task
taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = taskIdInput.value;

  const taskData = {
    title: titleInput.value.trim(),
    description: descriptionInput.value.trim(),
    status: statusInput.value,
  };

  try {
    if (id) {
      await apiRequest(`${API_URL}/${id}`, {
        method: "PUT",
        body: JSON.stringify(taskData),
      });

      showMessage("Task updated successfully!");
    } else {
      await apiRequest(API_URL, {
        method: "POST",
        body: JSON.stringify(taskData),
      });

      showMessage("Task added successfully!");
    }

    resetForm();
    loadTasks();
  } catch (error) {
    showMessage(error.message, "red");
  }
});

// Edit task
function editTask(task) {
  taskIdInput.value = task._id;
  titleInput.value = task.title;
  descriptionInput.value = task.description || "";
  statusInput.value = task.status;

  submitBtn.textContent = "Update Task";
  cancelEditBtn.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Reset form
function resetForm() {
  taskForm.reset();
  taskIdInput.value = "";

  submitBtn.textContent = "Add Task";
  cancelEditBtn.hidden = true;
}

// Cancel edit
cancelEditBtn.addEventListener("click", resetForm);

// Delete task
async function deleteTask(id) {
  if (!confirm("Are you sure you want to delete this task?")) {
    return;
  }

  try {
    await apiRequest(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    showMessage("Task deleted successfully!");
    loadTasks();
  } catch (error) {
    showMessage(error.message, "red");
  }
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userName");
  window.location.href = "login.html";
});

// Initial task loading
loadTasks();
