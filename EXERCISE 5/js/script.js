// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------
console.log("hello");

// NEW: show a list of tasks on the page
function displayTasks(list) {
  area.innerHTML = "";
  for (let i = 0; i < list.length; i++) {
    let box = document.createElement("div");
    box.innerText = list[i].description;

    box.style.padding = "50px 30px";
    box.style.marginBottom = "20px";
    box.style.fontSize = "40px";
    box.style.color = "white";
    box.style.textAlign = "center";
    box.style.borderRadius = "10px";

    if (list[i].priority === 1) {
      box.style.backgroundColor = "red";
    } else {
      box.style.backgroundColor = "grey";
    }
    area.appendChild(box);
  }
}
function addItem() {
  // 1- Create a new task
  // TODO
    let newTask={};
  //  2- Set the description from the text field
  // TODO
    newTask.description=document.getElementById("description").value;
  // 3- Set the priority from select field
  // TODO
    if (document.getElementById("priority").value === "High") {
      newTask.priority = 1;
    } else {
      newTask.priority = 0;
    }
  // 4- Add the new object to the array
  // TODO
    tasks.push(newTask);
  displayTasks(tasks); // NEW: show the tasks on the page
  console.log(tasks);
}

// NEW: the 3 filter functions
function showImportant() {
  let result = [];
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].priority === 1) {
      result.push(tasks[i]);
    }
  }
  displayTasks(result);
}

function showNotImportant() {
  let result = [];
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].priority === 0) {
      result.push(tasks[i]);
    }
  }
  displayTasks(result);
}

function showAll() {
  displayTasks(tasks);
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);

// NEW: an empty place on the page for the boxes
let container = document.querySelector(".container");
container.style.display = "flex";
container.style.width = "100%";
container.style.maxWidth = "none";
container.style.alignItems = "flex-start";

let area = document.createElement("div");
area.style.flex = "1";            // take all the free space on the right
area.style.minWidth = "500px";
area.style.marginLeft = "60px";
container.appendChild(area);
// NEW: make the 3 filter buttons (we cannot edit the HTML)
let form = document.querySelector("form");

let importantButton = document.createElement("button");
importantButton.type = "button";
importantButton.innerText = "Show only the important tasks";
form.appendChild(document.createElement("br"));
form.appendChild(document.createElement("br"));
form.appendChild(importantButton);

let notImportantButton = document.createElement("button");
notImportantButton.type = "button";
notImportantButton.innerText = "Show the tasks that are not important";
form.appendChild(document.createElement("br"));
form.appendChild(document.createElement("br"));
form.appendChild(notImportantButton);

let allButton = document.createElement("button");
allButton.type = "button";
allButton.innerText = "Show all the tasks";
form.appendChild(document.createElement("br"));
form.appendChild(document.createElement("br"));
form.appendChild(allButton);

// NEW: connect each button to its function
importantButton.addEventListener("click", showImportant);
notImportantButton.addEventListener("click", showNotImportant);
allButton.addEventListener("click", showAll);