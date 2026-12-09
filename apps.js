//1
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}

//2
function removeTask(button) {
  let li = button.parentElement;
  li.remove();
}

//3
function toggleComplete(checkbox) {
  let textSpan = checkbox.nextElementSibling;
  textSpan.classList.toggle("completed");
}

//4
function updateCharCount(input) {
  let countSpan = document.getElementById("char-count");
  countSpan.textContent = input.value.length;
}

//5
function logPriority(priorityEl) {
  console.log("Selected priority:", priorityEl.value);
}

//6
function addHighlight(input) {
  input.classList.add("highlight");
}

function removeHighlight(input) {
  input.classList.remove("highlight");
}

//7
function highlightTitle() {
  let title = document.getElementById("app-title");
  title.style.color = "blue";
}

function resetTitle() {
  let title = document.getElementById("app-title");
  title.style.color = "";
}

//8
function renameTask(span) {
  let newText = prompt("Enter new task text:", span.textContent);
  if (newText !== null && newText.trim() !== "") {
    span.textContent = newText;
  }
}

//9
function handleFormSubmit(event) {
  event.preventDefault();
  let input = document.getElementById("todo-input");

  if (input.value.trim() === "") {
    alert("Please enter a task!");
  }
}

//10
function initApp() {
  console.log("To-Do App Ready");
  let list = document.getElementById("todo-list");
  let taskCount = document.getElementById("task-count");
  taskCount.textContent = list.children.length;
}