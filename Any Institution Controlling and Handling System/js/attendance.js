
import { db } from "./firebase-config.js";

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

loadEmployees();

const attendanceForm =
document.getElementById("attendanceForm");

if (attendanceForm) {

attendanceForm.addEventListener(
"submit",
async (e) => {

e.preventDefault();

const employeeName =
document.getElementById("employeeName").value;

const attendanceStatus =
document.getElementById("attendanceStatus").value;

try {

await addDoc(
collection(db, "attendance"),
{
employeeName,
attendanceStatus,
date: new Date().toLocaleDateString()
}
);

alert("Attendance Saved");

attendanceForm.reset();

loadEmployees();
loadAttendance();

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

async function loadAttendance() {

const attendanceTable =
document.getElementById("attendanceTable");

if (!attendanceTable) return;

attendanceTable.innerHTML = "";

const snapshot =
await getDocs(
collection(db, "attendance")
);

snapshot.forEach((documentData) => {

const attendance =
documentData.data();

attendanceTable.innerHTML += `

<tr>
<td>${attendance.employeeName}</td>
<td>${attendance.attendanceStatus}</td>
<td>${attendance.date}</td>
<td>
<button onclick="deleteAttendance('${documentData.id}')">
Delete
</button>
</td>
</tr>
`;

});

}

window.deleteAttendance = async function(id) {

if (!confirm("Delete this attendance record?")) {
return;
}

await deleteDoc(
doc(db, "attendance", id)
);

loadAttendance();

};

loadAttendance();
