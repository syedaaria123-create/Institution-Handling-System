
import { db } from "./firebase-config.js";

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const paymentForm =
document.getElementById("paymentForm");

loadEmployees();
loadPayments();

if (paymentForm) {

paymentForm.addEventListener(
"submit",
async (e) => {

e.preventDefault();

const memberName =
document.getElementById("memberName").value;

const amount =
document.getElementById("amount").value;

const currency =
document.getElementById("currency").value;

const paymentType =
document.getElementById("paymentType").value;

const paymentProvider =
document.getElementById("paymentProvider").value;

const paymentStatus =
document.getElementById("paymentStatus").value;

try {

await addDoc(
collection(db, "payments"),
{
memberName,
amount,
currency,
paymentType,
paymentProvider,
paymentStatus,
createdAt: new Date()
}
);

alert("Payment Saved");

paymentForm.reset();

loadEmployees();
loadPayments();

} catch (error) {

console.error(error);

alert(error.message);

}

}
);

}

async function loadEmployees() {

const memberSelect =
document.getElementById("memberName");

if (!memberSelect) return;

memberSelect.innerHTML = `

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

memberSelect.innerHTML += `

<option value="${user.fullName}">
${user.fullName}
</option>
`;

}

});

}

async function loadPayments() {

const paymentTable =
document.getElementById("paymentTable");

if (!paymentTable) return;

paymentTable.innerHTML = "";

const snapshot =
await getDocs(
collection(db, "payments")
);

snapshot.forEach((documentData) => {

const payment =
documentData.data();

paymentTable.innerHTML += `

<tr>
<td>${payment.memberName}</td>
<td>${payment.amount}</td>
<td>${payment.currency}</td>
<td>${payment.paymentType}</td>
<td>${payment.paymentProvider || "-"}</td>
<td>${payment.paymentStatus}</td>
<td>
<button onclick="deletePayment('${documentData.id}')">
Delete
</button>
</td>
</tr>
`;

});

}

window.deletePayment =
async function(id) {

if (!confirm("Delete payment?")) {
return;
}

await deleteDoc(
doc(db, "payments", id)
);

loadPayments();

};
