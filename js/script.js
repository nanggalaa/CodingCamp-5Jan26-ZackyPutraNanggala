const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const filter = document.getElementById("filter");

let todos = [];

addBtn.addEventListener("click", function () {
  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") {
    alert("Input tidak boleh kosong");
    return;
  }

  todos.push({
    task: task,
    date: date,
    status: "active"
  });

  todoInput.value = "";
  dateInput.value = "";

  renderTodos(filter.value);
});

function renderTodos(filterValue = "all") {
  todoList.innerHTML = "";
  let visibleCount = 0;

  todos.forEach(function (todo, index) {
    if (filterValue === "all" || todo.status === filterValue) {
      visibleCount++;

      const li = document.createElement("li");
      li.textContent = `${todo.task} - ${todo.date}`;

      if (todo.status === "completed") {
        li.classList.add("completed");
      }

      li.addEventListener("click", function () {
        todo.status = todo.status === "active" ? "completed" : "active";
        renderTodos(filter.value);
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";

      deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        deleteTodo(index);
      });

      li.appendChild(deleteBtn);
      todoList.appendChild(li);
    }
  });

  document.getElementById("empty-text").style.display =
    visibleCount === 0 ? "block" : "none";
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos(filter.value);
}

filter.addEventListener("change", function () {
  renderTodos(filter.value);
});
