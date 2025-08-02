const baseUrl = 'http://localhost:8080/tasks';

let editingId = null;

const form = document.getElementById('taskForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const task = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    status: document.getElementById('status').value
  };

  if (editingId) {
    await fetch(`${baseUrl}/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    });
    editingId = null;
  } else {
    await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    });
  }

  form.reset();
  loadTasks();
});

async function loadTasks() {
  const res = await fetch(baseUrl);
  const tasks = await res.json();

  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  tasks.forEach(task => {
    const div = document.createElement('div');
    div.className = 'task-card';

    div.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.description}</p>
      <p>Status: <strong>${task.status}</strong></p>
      <div>
        <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    taskList.appendChild(div);
  });
}

async function deleteTask(id) {
  await fetch(`${baseUrl}/${id}`, { method: 'DELETE' });
  loadTasks();
}

async function editTask(id) {
  const res = await fetch(`${baseUrl}/${id}`);
  const task = await res.json();

  document.getElementById('title').value = task.title;
  document.getElementById('description').value = task.description;
  document.getElementById('status').value = task.status;

  editingId = id;
}

loadTasks();
