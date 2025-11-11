const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');

// ======== FUNÇÕES ========

// Salvar tarefas
function saveTasks() {
  const tasks = [];
  document.querySelectorAll('#taskList li').forEach(li => {
    tasks.push({
      text: li.querySelector('.task-text').textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Carregar tarefas
function loadTasks() {
  const saved = JSON.parse(localStorage.getItem('tasks') || '[]');
  saved.forEach(t => addTask(t.text, t.completed));
}

// Criar tarefa
function addTask(text, completed = false) {
  if (!text.trim()) return;

  const li = document.createElement('li');
  if (completed) li.classList.add('completed');

  const span = document.createElement('span');
  span.textContent = text;
  span.className = 'task-text';

  span.addEventListener('click', () => {
    li.classList.toggle('completed');
    saveTasks();
  });

  const del = document.createElement('button');
  del.textContent = '🗑';
  del.className = 'delete-btn';
  del.addEventListener('click', () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(del);
  taskList.appendChild(li);
  saveTasks();
}

// Filtro
function filterTasks(type) {
  document.querySelectorAll('#taskList li').forEach(li => {
    switch (type) {
      case 'active':
        li.style.display = li.classList.contains('completed') ? 'none' : 'flex';
        break;
      case 'completed':
        li.style.display = li.classList.contains('completed') ? 'flex' : 'none';
        break;
      default:
        li.style.display = 'flex';
    }
  });
}

// Busca
function searchTasks(query) {
  document.querySelectorAll('#taskList li').forEach(li => {
    const text = li.querySelector('.task-text').textContent.toLowerCase();
    li.style.display = text.includes(query.toLowerCase()) ? 'flex' : 'none';
  });
}

// Alternar tema
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

// Restaurar tema salvo
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
}

// ======== EVENTOS ========
addBtn.addEventListener('click', () => {
  addTask(taskInput.value);
  taskInput.value = '';
});

taskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    addTask(taskInput.value);
    taskInput.value = '';
  }
});

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterTasks(btn.dataset.filter);
  });
});

searchInput.addEventListener('input', e => {
  searchTasks(e.target.value);
});

// Inicializar
loadTasks();
