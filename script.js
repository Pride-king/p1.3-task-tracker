let editingTaskId = null;

const tasklist = [{
  id : 1,
  title: 'MTH201 Assignment',
  dueDate: '2022-12-23',
  priority: 'High',
  done: false
},{
  id : 2,
  title: 'Enterprenuership CLass',
  dueDate: '2022-12-20',
  priority: 'Medium',
  done: true
}];

let currentFilter = 'all';

function renderTask(){
    let taskTrackerHTML = '';
    let taskLeft = 0 ;
    for (let i = 0; i < tasklist.length; i++){
        const taskObject = tasklist[i];
        const overdue = isOverdue(taskObject);
            if (taskObject.done === false) {
                taskLeft++;
            }
            if (currentFilter === 'done' && taskObject.done === false) {
                continue;
            }

            if (currentFilter === 'active' && taskObject.done === true) {
                continue;
            }
        const title = taskObject.title;
        const isEditing = editingTaskId === taskObject.id;
        const dueDate = formatDate(taskObject.dueDate);
        const priority = taskObject.priority;
        const done = taskObject.done;
        const html =`
        <div class="task-item">
         <input type="checkbox" ${done ? 'checked' : ''} class="js-task-checkbox" data-task-id="${taskObject.id}">

        <div class="task-details">
          ${isEditing
        ? `<input type="text" value="${title}" class="js-edit-title-input">`
        : `<div class="${done ? 'completed' : ''}">${title}</div>`
}
            <div>${overdue ? 'Overdue · Due' : ''} ${dueDate}</div>
        </div>
      
      ${isEditing
         ? `<div>
           <button class="save-btn js-save-btn" data-task-id="${taskObject.id}">Save</button>
       </div>
       <div>
           <button class="js-cancel-btn">Cancel</button>
       </div>`
       : `<div class="high">
       ${priority}
       </div>
       <div>
           <button class="edit-btn js-edit-btn" data-task-id="${taskObject.id}">Edit</button>
       </div>
       <div>
           <button class="delete-btn js-delete-btn">Delete</button>
       </div>`
        }
        </div>
        `;
        taskTrackerHTML += html;
    }
    // to display number of task on page 
    document.querySelector('.js-task-counter')
    .textContent= `${taskLeft} tasks left`;

    // to display task list on page
    document.querySelector('.js-task-list')
    .innerHTML = taskTrackerHTML;

    document.querySelectorAll('.js-task-checkbox')
    .forEach((checkbox)=>{
        checkbox.addEventListener('change', ()=>{
           const taskId = checkbox.dataset.taskId;
           for (let i = 0; i < tasklist.length; i++){
            if(tasklist[i].id === Number(taskId)){
                tasklist[i].done = checkbox.checked;
                break;
            }
           };
           renderTask();
    });
});

        document.querySelectorAll('.js-edit-btn')
                .forEach((editButton) => {
                    editButton.addEventListener('click', () => {
                        const taskId = editButton.dataset.taskId;
                        editingTaskId = Number(taskId);
                        renderTask();
                    });
                });

                document.querySelectorAll('.js-save-btn')
                .forEach((saveButton)=>{
                    saveButton.addEventListener('click', ()=>{
                        const newTitle = document.querySelector('.js-edit-title-input').value;
                        const taskId = saveButton.dataset.taskId;
                        for(let i =0; i<tasklist.length; i++){
                            if(tasklist[i].id === Number(taskId)){
                                tasklist[i].title = newTitle
                                break;
                            }
                        }
                        editingTaskId = null;
                        renderTask();
                    });
                });

                document.querySelectorAll('.js-cancel-btn')
                .forEach((cancelButton)=>{
                    cancelButton.addEventListener('click', ()=>{
                        editingTaskId = null;
                        renderTask();
                    });
                });

    document.querySelectorAll('.js-delete-btn')
    .forEach((deleteButton, index)=>{
        deleteButton.addEventListener('click', ()=>{
            tasklist.splice(index,1);
            renderTask();
        });

    });

};

//program to update currentFilter and know which task to display and updated the selected class so the clicked filter button gets the green bacground
const allButton = document.querySelector('.js-all-filter');
const activeButton = document.querySelector('.js-active-filter');
const doneButton = document.querySelector('.js-done-filter');

allButton.addEventListener('click', ()=>{
    currentFilter = 'all';
    renderTask();
    allButton.classList.add('selected');
    activeButton.classList.remove('selected');
    doneButton.classList.remove('selected');
});

activeButton.addEventListener('click', ()=>{
    currentFilter = 'active';
    renderTask();
    activeButton.classList.add('selected');
    doneButton.classList.remove('selected');
    allButton.classList.remove('selected');
});

doneButton.addEventListener('click', ()=>{
    currentFilter = 'done';
    renderTask();
    doneButton.classList.add('selected');
    allButton.classList.remove('selected');
    activeButton.classList.remove('selected');
});

renderTask();

let nextTaskId = 3;

function addTask(){
    const inputElement = document.querySelector('.js-text-input');
    const title = inputElement.value;
    const dateInputElement = document.querySelector('.js-date-input');
    const dueDate = dateInputElement.value;
    const priorityInputElement= document.querySelector('.js-priority-input');
    const priority = priorityInputElement.value;
    
    tasklist.push({
        id : nextTaskId,
        title : title,
        dueDate : dueDate,
        priority : priority,
        done : false
    });

    nextTaskId++;
    inputElement.value = '';
    renderTask();
};

function isOverdue(task) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.dueDate);

    if (task.done === false && dueDate < today){
        return true;
    }

    return false;

};

function formatDate(dateString) {
    const date = new Date(dateString);

    return date.toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
    });  
};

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