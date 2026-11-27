
console.log("signup.js loaded");

import { auth, db } from "./firebase-config.js";

import {
createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
collection,
query,
where,
getDocs,
doc,
setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const emailInput =
document.getElementById("email");

const passwordInput =
document.getElementById("password");

const message =
document.getElementById("message");

document
.getElementById("adminSignup")
.addEventListener(
"click",
async () => {

const email =
emailInput.value;

const password =
passwordInput.value;

const fullName =
document.getElementById("fullName").value;

const adminQuery =
query(
collection(db, "users"),
where("role", "==", "admin")
);

const adminSnapshot =
await getDocs(adminQuery);

if (!adminSnapshot.empty) {

message.innerText =
"Admin account already exists.";

return;

}

try {

const userCredential =
await createUserWithEmailAndPassword(
auth,
email,
password
);

const user =
userCredential.user;

await setDoc(
doc(db, "users", user.uid),
{
fullName,
email,
role: "admin"
}
);

message.innerText =
"Admin account created.";

} catch (error) {

console.log(error);

message.innerText =
error.message;

}

}
);

document
.getElementById("employeeSignup")
.addEventListener(
"click",
async () => {

const email =
emailInput.value;

const password =
passwordInput.value;

const fullName =
document.getElementById("fullName").value;

try {

const userCredential =
await createUserWithEmailAndPassword(
auth,
email,
password
);

const user =
userCredential.user;

await setDoc(
doc(db, "users", user.uid),
{
fullName,
email,
role: "employee"
}
);

message.innerText =
"Employee account created.";

} catch (error) {

console.log(error);

message.innerText =
error.message;

}

}
);

