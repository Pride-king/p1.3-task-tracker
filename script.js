let editingTaskId = null;

let tasklist = [
  {
    id: 1,
    title: "MTH201 Assignment",
    dueDate: "2022-12-23",
    priority: "High",
    done: false,
  },
  {
    id: 2,
    title: "Enterprenuership CLass",
    dueDate: "2022-12-20",
    priority: "Medium",
    done: true,
  },
];

let currentFilter = "all";
let nextTaskId = 3;

function renderTask() {
  let taskTrackerHTML = "";
  let taskLeft = 0;
  for (let i = 0; i < tasklist.length; i++) {
    const taskObject = tasklist[i];
    const overdue = isOverdue(taskObject);
    if (taskObject.done === false) {
      taskLeft++;
    }
    if (currentFilter === "done" && taskObject.done === false) {
      continue;
    }

    if (currentFilter === "active" && taskObject.done === true) {
      continue;
    }
    const title = taskObject.title;
    const isEditing = editingTaskId === taskObject.id;
    const dueDate = formatDate(taskObject.dueDate);
    const priority = taskObject.priority;
    const done = taskObject.done;
    const html = `
  <div class="task-item">

    <input type="checkbox" ${done ? "checked" : ""}
      class="js-task-checkbox"
      data-task-id="${taskObject.id}">

    <div class="task-details">

      ${
        isEditing
          ? `<input type="text" value="${title}" class="js-edit-title-input">
             <p class="error-message js-edit-error"></p>`
          : `<div class="${done ? "completed" : ""}">${title}</div>`
      }

      <div class="task-meta">
        <div>${overdue ? "Overdue · " : ""}Due ${dueDate}</div>
        ${!isEditing ? `<div class="high">${priority}</div>` : ""}
      </div>

    </div>

    <div class="task-actions">
      ${
        isEditing
          ? `<button class="save-btn js-save-btn" data-task-id="${taskObject.id}">Save</button>
             <button class="js-cancel-btn">Cancel</button>`
          : `<button class="edit-btn js-edit-btn" data-task-id="${taskObject.id}">Edit</button>
             <button class="delete-btn js-delete-btn" data-task-id="${taskObject.id}">Delete</button>`
      }
    </div>

  </div>
`;
    taskTrackerHTML += html;
  }
  // to display number of task on page
  document.querySelector(".js-task-counter").textContent =
    `${taskLeft} tasks left`;

  // to display task list on page
  document.querySelector(".js-task-list").innerHTML = taskTrackerHTML;

  document.querySelectorAll(".js-task-checkbox").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const taskId = checkbox.dataset.taskId;
      for (let i = 0; i < tasklist.length; i++) {
        if (tasklist[i].id === Number(taskId)) {
          tasklist[i].done = checkbox.checked;
          saveTasks();
          break;
        }
      }
      renderTask();
    });
  });

  document.querySelectorAll(".js-edit-btn").forEach((editButton) => {
    editButton.addEventListener("click", () => {
      const taskId = editButton.dataset.taskId;
      editingTaskId = Number(taskId);
      renderTask();
    });
  });

  document.querySelectorAll(".js-save-btn").forEach((saveButton) => {
    saveButton.addEventListener("click", () => {
      const newTitle = document.querySelector(".js-edit-title-input").value;
      const taskId = saveButton.dataset.taskId;
      const editError = document.querySelector(".js-edit-error");

      if (newTitle.trim() === "") {
        editError.textContent = "Please enter a task title.";
        return;
      }

      for (let i = 0; i < tasklist.length; i++) {
        if (tasklist[i].id === Number(taskId)) {
          tasklist[i].title = newTitle;
          saveTasks();
          break;
        }
      }
      editingTaskId = null;
      renderTask();
    });
  });

  document.querySelectorAll(".js-cancel-btn").forEach((cancelButton) => {
    cancelButton.addEventListener("click", () => {
      editingTaskId = null;
      renderTask();
    });
  });

  document.querySelectorAll(".js-delete-btn").forEach((deleteButton) => {
    deleteButton.addEventListener("click", () => {
      const taskId = deleteButton.dataset.taskId;
      for (let i = 0; i < tasklist.length; i++) {
        if (tasklist[i].id === Number(taskId)) {
          tasklist.splice(i, 1);
          break;
        }
      }
      saveTasks();
      renderTask();
    });
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasklist));
}

function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    tasklist = JSON.parse(savedTasks);
  }

  let highestId = 0;

  for (let i = 0; i < tasklist.length; i++) {
    if (tasklist[i].id > highestId) {
      highestId = tasklist[i].id;
    }
  }
  nextTaskId = highestId + 1;
}

//program to update currentFilter and know which task to display and updated the selected class so the clicked filter button gets the green bacground
const allButton = document.querySelector(".js-all-filter");
const activeButton = document.querySelector(".js-active-filter");
const doneButton = document.querySelector(".js-done-filter");

allButton.addEventListener("click", () => {
  currentFilter = "all";
  renderTask();
  allButton.classList.add("selected");
  activeButton.classList.remove("selected");
  doneButton.classList.remove("selected");
});

activeButton.addEventListener("click", () => {
  currentFilter = "active";
  renderTask();
  activeButton.classList.add("selected");
  doneButton.classList.remove("selected");
  allButton.classList.remove("selected");
});

doneButton.addEventListener("click", () => {
  currentFilter = "done";
  renderTask();
  doneButton.classList.add("selected");
  allButton.classList.remove("selected");
  activeButton.classList.remove("selected");
});

loadTasks();
renderTask();

document.querySelector(".js-text-input").addEventListener("input", () => {
  document.querySelector(".js-title-error").textContent = "";
});
document.querySelector(".js-date-input").addEventListener("input", () => {
  document.querySelector(".js-date-error").textContent = "";
});

function addTask() {
  const inputElement = document.querySelector(".js-text-input");
  const title = inputElement.value;
  const dateInputElement = document.querySelector(".js-date-input");
  const dueDate = dateInputElement.value;
  const priorityInputElement = document.querySelector(".js-priority-input");
  const priority = priorityInputElement.value;
  const titleError = document.querySelector(".js-title-error");
  const dateError = document.querySelector(".js-date-error");
  titleError.textContent = "";
  dateError.textContent = "";

  if (title.trim() === "") {
    titleError.textContent = "Please enter a task title.";
    return;
  }

  if (dueDate === "") {
    dateError.textContent = "Please select a due date.";
    return;
  }

  tasklist.push({
    id: nextTaskId,
    title: title,
    dueDate: dueDate,
    priority: priority,
    done: false,
  });

  nextTaskId++;
  saveTasks();
  inputElement.value = "";
  dateInputElement.value = "";
  renderTask();
}

function isOverdue(task) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(task.dueDate);

  if (task.done === false && dueDate < today) {
    return true;
  }

  return false;
}

function formatDate(dateString) {
  const date = new Date(dateString);

  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

//document.querySelectorAll('.js-edit-btn')
// .forEach((editButton) => {
//  editButton.addEventListener('click', () => {
// const inputElement = document.querySelector('.js-text-input');
// const dateInputElement = document.querySelector('.js-date-input');
// const priorityInputElement= document.querySelector('.js-priority-input');
// const taskId = editButton.dataset.taskId;

//  editingTaskId = Number(taskId);
//  renderTask();

// for(let i = 0; i < tasklist.length; i++){
//     if(tasklist[i].id === Number(taskId)){
//         inputElement.value = tasklist[i].title;
//         dateInputElement.value = tasklist[i].dueDate;
//         priorityInputElement.value = tasklist[i].priority;
//         break;
//     }
// }
//     });
//  });
