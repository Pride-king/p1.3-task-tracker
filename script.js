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

    for (let i = 0; i < tasklist.length; i++){
        const taskObject = tasklist[i];
            if (currentFilter === 'done' && taskObject.done === false) {
                continue;
            }

            if (currentFilter === 'active' && taskObject.done === true) {
                continue;
            }
        const title = taskObject.title;
        const dueDate = taskObject.dueDate;
        const priority = taskObject.priority;
        const done = taskObject.done;
        const html =`
        <div class="task-item">
         <input type="checkbox" ${done ? 'checked' : ''} class="js-task-checkbox" data-task-id="${taskObject.id}">
         
    

        <div class="task-details">
           <div class="${done ? 'completed' : ''}">${title}</div>
            <div>${dueDate}</div>
        </div>
      
       <div class="task-item2">
        <div class="high">${priority}</div>

         <div>
        <button class="edit-btn js-edit-btn">Edit</button>
        </div>
        
        <div>
        <button class="delete-btn  js-delete-btn">Delete</button>
        </div>
        </div>
        </div>
        `
        taskTrackerHTML += html;
    }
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
           }
           renderTask();
           console.log(tasklist)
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
document.querySelector('.js-all-filter')
.addEventListener('click', ()=>{
    currentFilter = 'all';
    renderTask();
});
document.querySelector('.js-active-filter')
.addEventListener('click', ()=>{
    currentFilter = 'active';
    renderTask();
});
document.querySelector('.js-done-filter')
.addEventListener('click', ()=>{
    currentFilter = 'done';
    renderTask();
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