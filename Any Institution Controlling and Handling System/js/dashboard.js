
import { db } from "./firebase-config.js";

import {
collection,
getDocs,
query,
orderBy,
limit
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

async function loadDashboard() {

try {

    const employeesSnapshot =
        await getDocs(collection(db, "employees"));

    document.getElementById("employeeCount").innerText =
        employeesSnapshot.size;

    const attendanceSnapshot =
        await getDocs(collection(db, "attendance"));

    document.getElementById("attendanceCount").innerText =
        attendanceSnapshot.size;

    const tasksSnapshot =
        await getDocs(collection(db, "tasks"));

    document.getElementById("taskCount").innerText =
        tasksSnapshot.size;

    const paymentsSnapshot =
        await getDocs(collection(db, "payments"));

    document.getElementById("paymentCount").innerText =
        paymentsSnapshot.size;

    loadNotifications();

} catch (error) {

    console.error(error);

}

}

async function loadNotifications() {

const notificationList =
    document.getElementById("notificationList");

notificationList.innerHTML = "";

const q = query(
    collection(db, "notifications"),
    orderBy("createdAt", "desc"),
    limit(5)
);

const snapshot = await getDocs(q);

snapshot.forEach((doc) => {

    const data = doc.data();

    const li = document.createElement("li");

    li.innerText = data.message;

    notificationList.appendChild(li);

});

}

loadDashboard();

