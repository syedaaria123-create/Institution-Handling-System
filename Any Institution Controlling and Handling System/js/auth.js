console.log("auth.js loaded");

import { auth, db } from "./firebase-config.js";

import {
signInWithEmailAndPassword,
signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
doc,
getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const loginForm = document.getElementById("loginForm");

if (loginForm) {

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const message =
        document.getElementById("message");

    try {

        const userCredential =
            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

        const user =
            userCredential.user;

        const userDoc =
            await getDoc(
                doc(db, "users", user.uid)
            );

        if (!userDoc.exists()) {

            message.innerText =
                "User role not found";

            return;

        }

        const role =
            userDoc.data().role;

        localStorage.setItem(
            "role",
            role
        );

        if (role === "admin") {

            window.location.href =
                "dashboard.html";

        } else {

            window.location.href =
                "employee-dashboard.html";

        }

    } catch (error) {

        console.log(error);

        message.innerText =
            error.message;

    }

});

}

window.logout = async function () {

    await signOut(auth);

    localStorage.removeItem("role");

    window.location.href =
        "index.html";

};

