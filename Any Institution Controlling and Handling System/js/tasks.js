
import { db } from "./firebase-config.js";

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

loadEmployees();

const taskForm =
document.getElementById("taskForm");

if (taskForm) {

taskForm.addEventListener(
"submit",
async (e) => {

e.preventDefault();

const employeeName =
document.getElementById("employeeName").value;

const taskTitle =
document.getElementById("taskTitle").value;

const dueDate =
document.getElementById("dueDate").value;

const taskStatus =
document.getElementById("taskStatus").value;

try {

await addDoc(
collection(db, "tasks"),
{
employeeName,
employeeFullName: employeeName,
taskTitle,
dueDate,
taskStatus,
createdAt: new Date()
}
);

alert("Task Assigned");

taskForm.reset();

loadEmployees();
loadTasks();

} catch (error) {

console.error(error);

}

}
);

}

async function loadEmployees() {

const employeeSelect =
document.getElementById("employeeName");

if (!employeeSelect) return;

employeeSelect.innerHTML = `

<option value="">
Select Employee
</option>
`;

const snapshot =
await getDocs(
collection(db, "users")
);

snapshot.forEach((documentData) => {

const user =
documentData.data();

if (user.role === "employee") {

employeeSelect.innerHTML += `

<option value="${user.fullName}">
${user.fullName}
</option>
`;

}

});

}

async function loadTasks() {

const taskTable =
document.getElementById("taskTable");

if (!taskTable) return;

taskTable.innerHTML = "";

const snapshot =
await getDocs(
collection(db, "tasks")
);

snapshot.forEach((documentData) => {

const task =
documentData.data();

taskTable.innerHTML += `

<tr>
<td>${task.employeeName}</td>
<td>${task.taskTitle}</td>
<td>${task.dueDate}</td>
<td>${task.taskStatus}</td>
<td>
<button onclick="deleteTask('${documentData.id}')">
Delete
</button>
</td>
</tr>
`;

});

}

window.deleteTask =
async function(id) {

if (!confirm("Delete this task?")) {
return;
}

await deleteDoc(
doc(db, "tasks", id)
);

loadTasks();

};

loadTasks();
