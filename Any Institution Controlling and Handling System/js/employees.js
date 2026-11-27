
import { db } from "./firebase-config.js";

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc,
updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let editId = null;

const employeeForm =
document.getElementById("employeeForm");

if (employeeForm) {


employeeForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const designation = document.getElementById("designation").value;

    await addDoc(collection(db, "employees"), {
        fullName,
        email,
        phone,
        designation,
        createdAt: new Date()
    });

    employeeForm.reset();
    loadEmployees();

});


}

async function loadEmployees() {


const employeeTable =
    document.getElementById("employeeTable");

employeeTable.innerHTML = "";

const snapshot =
    await getDocs(collection(db, "employees"));

snapshot.forEach((empDoc) => {

    const employee = empDoc.data();

    employeeTable.innerHTML += `
    <tr>
        <td>${employee.fullName}</td>
        <td>${employee.email || ""}</td>
        <td>${employee.phone || ""}</td>
        <td>${employee.designation || ""}</td>
        <td>
            <button onclick="openEdit('${empDoc.id}', '${employee.fullName}', '${employee.email}', '${employee.phone}', '${employee.designation}')">Edit</button>
            <button onclick="deleteEmployee('${empDoc.id}')">Delete</button>
        </td>
    </tr>
    `;

});


}

window.deleteEmployee = async function (id) {


await deleteDoc(doc(db, "employees", id));
loadEmployees();


};

window.openEdit = function (id, name, email, phone, designation) {


editId = id;

document.getElementById("editName").value = name;
document.getElementById("editEmail").value = email;
document.getElementById("editPhone").value = phone;
document.getElementById("editDesignation").value = designation;

document.getElementById("editModal").style.display = "block";


};

window.closeModal = function () {


document.getElementById("editModal").style.display = "none";


};

window.saveEdit = async function () {


const ref = doc(db, "employees", editId);

await updateDoc(ref, {

    fullName: document.getElementById("editName").value,
    email: document.getElementById("editEmail").value,
    phone: document.getElementById("editPhone").value,
    designation: document.getElementById("editDesignation").value

});

closeModal();
loadEmployees();


};
