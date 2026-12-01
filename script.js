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

function renderTask(){
    let taskTrackerHTML = '';

    for (let i = 0; i < tasklist.length; i++){
        const taskObject = tasklist[i];
        const id = taskObject.id;
        const title = taskObject.title;
        const dueDate = taskObject.dueDate;
        const priority = taskObject.priority;
        const done = taskObject.done;
        const html =`
        <div class="task-item">
        
        <input type="checkbox" ${done ? 'checked' : ''}>

        <div class="task-item">
         <div>${title}</div>
        
        <div>${dueDate}</div>
        </div>
       
        <div>${priority}</div>
        
        <div>
        <button class="task-btn js-delete-btn">DELETE</button>
        </div>
        </div>
        `
        taskTrackerHTML += html;
    }
    document.querySelector('.js-task-list')
    .innerHTML = taskTrackerHTML;

}