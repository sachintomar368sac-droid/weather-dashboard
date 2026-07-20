const taskInput=document.getElementById("taskInput");

const addTask=document.getElementById("addTask");

const taskList=document.getElementById("taskList");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

function saveTasks(){

localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderTasks(filter="all"){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

if(filter==="active"&&task.completed)return;

if(filter==="completed"&&!task.completed)return;

const li=document.createElement("li");

const span=document.createElement("span");

span.textContent=task.text;

if(task.completed){

span.classList.add("completed");
}

span.onclick=()=>{

task.completed=!task.completed;

saveTasks();

renderTasks(filter);
};
taskInput.addEventListener("keypress",function(event){

if(event.key==="Enter"){

addTask.click();

}

});
const edit=document.createElement("button");

edit.textContent="Edit";

edit.onclick=()=>{

const newTask=prompt("Edit Task",task.text);

if(newTask){

task.text=newTask;

saveTasks();

renderTasks(filter);
}
};

const del=document.createElement("button");

del.textContent="Delete";

del.onclick=()=>{

tasks.splice(index,1);

saveTasks();

renderTasks(filter);
};

li.appendChild(span);

li.appendChild(edit);

li.appendChild(del);

taskList.appendChild(li);

});
}

addTask.onclick=()=>{

if(taskInput.value==="")return;

tasks.push({

text:taskInput.value,

completed:false
});

taskInput.value="";

saveTasks();

renderTasks();
};

document.querySelectorAll(".filters button").forEach(button=>{

button.onclick=()=>{

renderTasks(button.dataset.filter);
};

});

renderTasks();