// ===== Task Manager Logic (Vanilla JS) =====

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;

const list = document.getElementById("list");
const taskIn = document.getElementById("taskIn");
const empty = document.getElementById("empty");
const modalBg = document.getElementById("modalBg");
const modal = document.getElementById("modal");
const editIn = document.getElementById("editIn");

// Save to localStorage
function save(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks
function display(){
  list.innerHTML="";
  tasks.forEach(showCard);
  empty.style.display = tasks.length ? "none" : "block";
}

// Add task (Enter key supported)
taskIn.addEventListener("keydown", e=>{
  if(e.key==="Enter") addTask();
});

function addTask(){
  const val = taskIn.value.trim();
  if(!val) return alert("Task empty hai bhai 😅");

  tasks.push({
    id:Date.now(),
    title:val,
    status:"pending"
  });

  save();
  display();
  taskIn.value="";
}

// Create card
function showCard(t){
  const d = document.createElement("div");
  d.className="task "+(t.status==="completed"?"completed":"");
  d.id=t.id;

  d.innerHTML=`
    <b>${t.title}</b><br>
    <button onclick="openEdit(${t.id})">Edit</button>
    ${t.status==="pending"
      ? `<button onclick="completeTask(${t.id})">Complete</button>`
      : ``}
    <button onclick="deleteTask(${t.id})" style="color:red">Delete</button>
  `;

  list.appendChild(d);
}

// Complete task
function completeTask(id){
  const t = tasks.find(x=>x.id===id);
  t.status="completed";
  save();
  display();
}

// Delete task
function deleteTask(id){
  tasks = tasks.filter(t=>t.id!==id);
  save();
  display();
}

// Filters
function filterTasks(type,btn){
  document.querySelectorAll(".fbtn").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");

  document.querySelectorAll(".task").forEach(el=>{
    const t = tasks.find(x=>x.id==el.id);
    el.style.display =
      type==="all" || t.status===type ? "block" : "none";
  });
}

// Edit
function openEdit(id){
  editId=id;
  editIn.value = tasks.find(t=>t.id===id).title;
  modalBg.style.display="flex";
  setTimeout(()=>modal.classList.add("show"),30);
}

function closeModal(){
  modal.classList.remove("show");
  setTimeout(()=>modalBg.style.display="none",300);
}

function saveEdit(){
  const t = tasks.find(x=>x.id===editId);
  t.title=editIn.value;
  save();
  display();
  closeModal();
}

// Dark Mode
function toggleTheme(){
  document.body.classList.toggle("dark");
}

// Initial render
display();
