
import { auth, db } from "./firebase-config.js";

import {
collection,
getDocs,
doc,
getDoc,
updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

onAuthStateChanged(auth, async (user) => {

if (!user) return;

document.getElementById(
"employeeEmail"
).innerText = user.email;

const userDoc =
await getDoc(
doc(db, "users", user.uid)
);

if (!userDoc.exists()) return;

const fullName =
userDoc.data().fullName;

loadTasks(fullName);
loadAttendance(fullName);
loadNotifications(fullName);
loadPayments(fullName);

});

async function loadTasks(fullName) {

const taskList =
document.getElementById("taskList");

taskList.innerHTML = "";

const snapshot =
await getDocs(
collection(db, "tasks")
);

snapshot.forEach((docData) => {

const task =
docData.data();

if (
task.employeeName === fullName
) {

taskList.innerHTML += `

<li>

<b>${task.taskTitle}</b>

<br>

Status:
${task.taskStatus}

<br>

Due:
${task.dueDate}

<br><br>

<select
onchange="updateTaskStatus(
'${docData.id}',
this.value
)"

>

<option value="">
Change Status
</option>

<option value="Pending">
Pending
</option>

<option value="In Progress">
In Progress
</option>

<option value="Completed">
Completed
</option>

</select>

</li>

<hr>

`;

}

});

}

async function loadAttendance(fullName) {

const attendanceList =
document.getElementById(
"attendanceList"
);

attendanceList.innerHTML = "";

const snapshot =
await getDocs(
collection(db, "attendance")
);

snapshot.forEach((docData) => {

const attendance =
docData.data();

if (
attendance.employeeName === fullName
) {

attendanceList.innerHTML += `

<li>
${attendance.attendanceStatus}
(${attendance.date})
</li>
`;

}

});

}

async function loadNotifications(fullName) {

const notificationList =
document.getElementById(
"notificationList"
);

notificationList.innerHTML = "";

const snapshot =
await getDocs(
collection(db, "notifications")
);

snapshot.forEach((docData) => {

const notification =
docData.data();

if (
notification.targetEmployee === fullName ||
notification.targetEmployee === "All Employees"
) {

notificationList.innerHTML += `

<li>
${notification.message}
</li>
`;

}

});

}

async function loadPayments(fullName) {

const paymentList =
document.getElementById(
"paymentList"
);

paymentList.innerHTML = "";

const snapshot =
await getDocs(
collection(db, "payments")
);

snapshot.forEach((docData) => {

const payment =
docData.data();

if (
payment.memberName === fullName
) {

paymentList.innerHTML += `

<li>
${payment.amount}
${payment.currency}
-
${payment.paymentStatus}
</li>
`;

}

});

}

window.updateTaskStatus =
async function(taskId, status) {

if (!status) return;

await updateDoc(
doc(db, "tasks", taskId),
{
taskStatus: status
}
);

location.reload();

};
