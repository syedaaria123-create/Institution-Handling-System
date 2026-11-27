
import { db } from "./firebase-config.js";

import {
collection,
addDoc,
getDocs,
query,
limit
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const settingsForm =
document.getElementById("settingsForm");

if (settingsForm) {


settingsForm.addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();

        const instituteName =
            document.getElementById("instituteName").value;

        const adminEmail =
            document.getElementById("adminEmail").value;

        const phone =
            document.getElementById("phone").value;

        try {

            await addDoc(
                collection(db, "settings"),
                {
                    instituteName,
                    adminEmail,
                    phone,
                    createdAt: new Date()
                }
            );

            alert("Settings Saved");

            loadSettings();

        } catch (error) {

            console.error(error);

        }

    }
);


}

async function loadSettings() {


const q = query(
    collection(db, "settings"),
    limit(1)
);

const snapshot = await getDocs(q);

snapshot.forEach((doc) => {

    const data = doc.data();

    document.getElementById("instituteName").value =
        data.instituteName || "";

    document.getElementById("adminEmail").value =
        data.adminEmail || "";

    document.getElementById("phone").value =
        data.phone || "";

});


}

loadSettings();
