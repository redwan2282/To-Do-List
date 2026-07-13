// Select HTML Elements

const taskInput = document.getElementById("taskInput");
const deadlineInput = document.getElementById("deadlineInput");
const clearDeadline = document.getElementById("clearDeadline");
const addBtn = document.getElementById("addBtn");
const timeline = document.getElementById("timeline");
const emptyState = document.getElementById("emptyState");


// Store All Tasks

let tasks = [];
let id = 1;


// Show / Hide Clear Button

deadlineInput.addEventListener("input", function () {

    if(deadlineInput.value==""){
        clearDeadline.style.display="none";
    }
    else{
        clearDeadline.style.display="block";
    }

});


// Clear Deadline

clearDeadline.addEventListener("click",function(){

    deadlineInput.value="";
    clearDeadline.style.display="none";

});


// Add Button

addBtn.addEventListener("click",addTask);


// Press Enter To Add Task

taskInput.addEventListener("keydown",function(e){

    if(e.key==="Enter"){
        addTask();
    }

});


// Add Task Function

function addTask(){

    let text=taskInput.value.trim();

    if(text==""){
        alert("Please enter a task");
        taskInput.focus();
        return;
    }

    let deadline=null;

    if(deadlineInput.value!=""){
        deadline=new Date(deadlineInput.value).getTime();
    }

    let task={

        id:id,
        text:text,
        deadline:deadline,
        finished:false,
        created:Date.now()

    };

    id++;

    tasks.push(task);

    taskInput.value="";
    deadlineInput.value="";
    clearDeadline.style.display="none";

    renderTasks();

    taskInput.focus();

}


// Sort Tasks

function sortTasks(){

    tasks.sort(function(a,b){

        if(a.deadline==null && b.deadline==null){
            return a.created-b.created;
        }

        if(a.deadline==null){
            return 1;
        }

        if(b.deadline==null){
            return -1;
        }

        return a.deadline-b.deadline;

    });

}
// Finish Task

function finishTask(taskId){

    for(let i=0;i<tasks.length;i++){

        if(tasks[i].id==taskId){
            tasks[i].finished=!tasks[i].finished;
            break;
        }

    }

    renderTasks();

}


// Delete Task

function deleteTask(taskId){

    for(let i=0;i<tasks.length;i++){

        if(tasks[i].id==taskId){
            tasks.splice(i,1);
            break;
        }

    }

    renderTasks();

}


// Format Date

function formatDate(time){

    let date=new Date(time);

    return date.toLocaleString();

}


// Show All Tasks

function renderTasks(){

    sortTasks();

    timeline.innerHTML="";

    if(tasks.length==0){

        emptyState.style.display="block";
        return;

    }

    emptyState.style.display="none";


    for(let i=0;i<tasks.length;i++){

        let task=tasks[i];

        let overdue=false;

        if(task.deadline!=null && task.finished==false){

            if(Date.now()>task.deadline){
                overdue=true;
            }

        }


        let div=document.createElement("div");

        div.className="task";

        if(task.finished){
            div.classList.add("finished");
        }

        if(overdue){
            div.classList.add("overdue");
        }


        let deadlineText="No Deadline";

        if(task.deadline!=null){

            if(overdue){
                deadlineText="Overdue : "+formatDate(task.deadline);
            }
            else{
                deadlineText="Deadline : "+formatDate(task.deadline);
            }

        }


        div.innerHTML=`

            <p>${task.text}</p>

            <div class="meta-row">

                <span class="deadline-tag">${deadlineText}</span>

                <div class="actions">

                    <button class="btn finish-btn">
                        ${task.finished ? "Undo" : "Finish"}
                    </button>

                    <button class="btn del-btn">
                        Delete
                    </button>

                </div>

            </div>

        `;


        let finishBtn=div.querySelector(".finish-btn");

        finishBtn.addEventListener("click",function(){

            finishTask(task.id);

        });


        let deleteBtn=div.querySelector(".del-btn");

        deleteBtn.addEventListener("click",function(){

            deleteTask(task.id);

        });


        timeline.appendChild(div);

    }

}


// Check Every 15 Seconds

setInterval(function(){

    renderTasks();

},15000);


// First Load

renderTasks();