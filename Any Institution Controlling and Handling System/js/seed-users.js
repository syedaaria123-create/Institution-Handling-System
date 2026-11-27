
import { db } from "./js/firebase-config.js";

import {
setDoc,
doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/**

* CREATE DEFAULT USERS (RUN ONCE)
  */

async function createUsers() {


try {

    // ADMIN USER
    await setDoc(doc(db, "users", "admin1"), {
        email: "admin@aims.com",
        role: "admin",
        name: "System Admin",
        createdAt: new Date()
    });

    // EMPLOYEE USER
    await setDoc(doc(db, "users", "emp1"), {
        email: "employee@aims.com",
        role: "employee",
        name: "Default Employee",
        createdAt: new Date()
    });

    console.log("Users created successfully");

} catch (error) {

    console.error("Error creating users:", error);

}


}

createUsers();
