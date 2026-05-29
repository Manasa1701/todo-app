const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const filterButtons = document.querySelectorAll(".filter-btn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

renderTodos();

/* ADD TASK */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  todos.push({
    id: Date.now(),
    text,
    completed: false
  });

  input.value = "";
  saveTodos();
  renderTodos();
});

/* EVENT DELEGATION */
todoList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (e.target.classList.contains("delete-btn")) {
    todos = todos.filter(t => t.id !== id);
  }

  if (e.target.classList.contains("toggle-btn")) {
    todos = todos.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
  }

  if (e.target.classList.contains("edit-btn")) {
    editTask(id);
    return;
  }

  saveTodos();
  renderTodos();
});

/* FILTERS */
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;

    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    renderTodos();
  });
});

/* RENDER */
function renderTodos() {
  todoList.innerHTML = "";

  let filtered = todos;

  if (currentFilter === "active") {
    filtered = todos.filter(t => !t.completed);
  }

  if (currentFilter === "completed") {
    filtered = todos.filter(t => t.completed);
  }

  filtered.forEach(todo => {
    const li = document.createElement("li");
    li.dataset.id = todo.id;

    if (todo.completed) li.classList.add("completed");

    li.innerHTML = `
      <span>${todo.text}</span>
      <div class="actions">
        <button class="toggle-btn">
          ${todo.completed ? "Undo" : "Done"}
        </button>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    todoList.appendChild(li);
  });
}

/* EDIT */
function editTask(id) {
  const li = document.querySelector(`li[data-id="${id}"]`);
  const todo = todos.find(t => t.id === id);

  li.innerHTML = `
    <input class="edit-input" value="${todo.text}" />
    <button class="save-btn">Save</button>
  `;

  li.querySelector(".save-btn").addEventListener("click", () => {
    const newText = li.querySelector(".edit-input").value.trim();
    if (!newText) return;

    todos = todos.map(t =>
      t.id === id ? { ...t, text: newText } : t
    );

    saveTodos();
    renderTodos();
  });
}

/* LOCAL STORAGE */
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}