function domLoaded() {
   let addButton = document.getElementById("addBtn");
   let textBox = document.getElementById("taskInput");

   addButton.addEventListener("click", addBtnClick);

   textBox.addEventListener("keyup", function(event) {
      if (event.key === "Enter") {
         addBtnClick();
      }
   });

   let doneButtons = document.querySelectorAll(".done-btn");
   for (let i = 0; i < doneButtons.length; i++) {
      doneButtons[i].addEventListener("click", removeTask);
   }
}

function addBtnClick() {
   let textBox = document.getElementById("taskInput");
   let newTask = textBox.value.trim();

   if (newTask !== "") {
      addTask(newTask);
      textBox.value = "";
   }

   textBox.focus();
}

function addTask(task) {
   let newLI = document.createElement("li");
   newLI.innerHTML = '<span class="task-text">' + task + '</span><button class="done-btn">&#10006;</button>';

   let taskList = document.querySelector("ol");
   taskList.appendChild(newLI);

   let doneButtons = document.querySelectorAll(".done-btn");
   doneButtons[doneButtons.length - 1].addEventListener("click", removeTask);
}

function removeTask(event) {
   let li = event.target.parentNode;
   li.parentNode.removeChild(li);
}

document.addEventListener("DOMContentLoaded", domLoaded);
