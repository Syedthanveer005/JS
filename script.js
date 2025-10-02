const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
let counter = 0; // increment counter

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  counter++; // increment each time
  const li = document.createElement("li");
  li.textContent = `${counter}. ${taskText}`;

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "✖";
  delBtn.style.background = "red";
  delBtn.style.marginLeft = "10px";
  delBtn.addEventListener("click", () => {
    li.remove();
    renumberTasks();
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);
  taskInput.value = "";
}

function renumberTasks() {
  const items = document.querySelectorAll("#taskList li");
  counter = 0;
  items.forEach(item => {
    counter++;
    let text = item.textContent.replace(/^\d+\.\s*/, '');
    item.firstChild.textContent = `${counter}. ${text}`;
  });
}
