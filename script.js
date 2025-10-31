let todos = [];

const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

const viewSection = document.getElementById("view-section");
const viewText = document.getElementById("view-text");
const closeViewBtn = document.getElementById("close-view");

// Add new todo
addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();
  if (text === "") return alert("Please enter a todo!");

  const todo = {
    id: Date.now(),
    text,
    completed: false,
  };

  todos.push(todo);
  todoInput.value = "";
  renderTodos();
});

// Display all todos
function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = todo.completed ? "completed" : "";

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.addEventListener("click", () => toggleComplete(todo.id));

    const buttons = document.createElement("div");

    const viewBtn = document.createElement("button");
    viewBtn.textContent = "View";
    viewBtn.classList.add("view-btn");
    viewBtn.onclick = () => viewTodo(todo.id);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");
    editBtn.onclick = () => editTodo(todo.id);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => deleteTodo(todo.id);

    buttons.append(viewBtn, editBtn, deleteBtn);
    li.append(span, buttons);
    todoList.appendChild(li);
  });
}

// Mark as completed
function toggleComplete(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  renderTodos();
}

// Delete todo
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
}

// Edit todo
function editTodo(id) {
  const todo = todos.find((t) => t.id === id);
  const newText = prompt("Edit your todo:", todo.text);
  if (newText !== null && newText.trim() !== "") {
    todo.text = newText.trim();
    renderTodos();
  }
}

// View single todo
function viewTodo(id) {
  const todo = todos.find((t) => t.id === id);
  viewText.textContent = `Todo: ${todo.text} ${
    todo.completed ? "(Completed)" : "(Pending)"
  }`;
  viewSection.classList.remove("hidden");
}

// Close view
closeViewBtn.addEventListener("click", () => {
  viewSection.classList.add("hidden");
});
