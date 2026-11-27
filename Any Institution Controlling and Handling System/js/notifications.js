
import { db } from "./firebase-config.js";

import {
collection,
addDoc,
getDocs,
query,
orderBy,
deleteDoc,
updateDoc,
doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const notificationForm =
document.getElementById("notificationForm");

loadEmployees();
loadNotifications();

if (notificationForm) {

notificationForm.addEventListener(
"submit",
async (e) => {

e.preventDefault();

const notificationMessage =
document.getElementById("notificationMessage").value;

const targetEmployee =
document.getElementById("targetEmployee").value;

try {

await addDoc(
collection(db, "notifications"),
{
message: notificationMessage,
targetEmployee,
createdAt: new Date()
}
);

alert("Notification Sent");

notificationForm.reset();

loadEmployees();
loadNotifications();

} catch (error) {

console.error(error);

alert(error.message);

}

}
);

}

async function loadEmployees() {

const employeeSelect =
document.getElementById("targetEmployee");

if (!employeeSelect) return;

employeeSelect.innerHTML = `

<option value="All Employees">
All Employees
</option>
`;

const snapshot =
await getDocs(
collection(db, "users")
);

snapshot.forEach((documentData) => {

const user =
documentData.data();

if (
user.role === "employee" &&
user.fullName
) {

employeeSelect.innerHTML += `

<option value="${user.fullName}">
${user.fullName}
</option>
`;

}

});

}

async function loadNotifications() {

const notificationList =
document.getElementById("notificationList");

if (!notificationList) return;

notificationList.innerHTML = "";

const q = query(
collection(db, "notifications"),
orderBy("createdAt", "desc")
);

const snapshot =
await getDocs(q);

snapshot.forEach((documentData) => {

const notification =
documentData.data();

notificationList.innerHTML += `

<li>
<b>To:</b> ${notification.targetEmployee}<br>
<b>Message:</b> ${notification.message}
<br><br>

<button onclick="editNotification('${documentData.id}','${notification.message}')">
Edit
</button>

<button onclick="deleteNotification('${documentData.id}')">
Delete
</button>

<hr>
</li>
`;

});

}

window.deleteNotification =
async function(id) {

if (!confirm("Delete notification?")) {
return;
}

await deleteDoc(
doc(db, "notifications", id)
);

loadNotifications();

};

window.editNotification =
async function(id, oldMessage) {

const newMessage =
prompt(
"Edit Notification",
oldMessage
);

if (!newMessage) return;

await updateDoc(
doc(db, "notifications", id),
{
message: newMessage
}
);

loadNotifications();

};
