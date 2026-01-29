const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  document.getElementById("taskCounter").textContent =
    `Total: ${total} | Completed: ${completed}`;
}

function loadTasks() {
  const storedTasks = localStorage.getItem("tasks");
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
    tasks.forEach(task => createTask(task.text, task.completed));
    updateCounter();
  }
}

function createTask(text, completed = false) {
  const li = document.createElement("li");
  li.textContent = text;

  if (completed) {
    li.classList.add("completed");
  }

  li.addEventListener("click", () => {
    li.classList.toggle("completed");

    const task = tasks.find(t => t.text === text);
    task.completed = li.classList.contains("completed");
    saveTasks();
    updateCounter();
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";

  delBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();

    tasks = tasks.filter(t => t.text !== text);
    saveTasks();
    updateCounter();
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();

  if (taskText !== "") {
    const taskObj = {
      text: taskText,
      completed: false
    };

    tasks.push(taskObj);
    saveTasks();
    createTask(taskText);
    updateCounter();

    taskInput.value = "";
  } else {
    alert("Please enter a task!");
  }
});

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

loadTasks();
