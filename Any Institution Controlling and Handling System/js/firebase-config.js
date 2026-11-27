
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getAuth
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCGFHCEPxftQw3gSyUDxEiZhlubRNF3w6M",
  authDomain: "institute-management-sys-27a8e.firebaseapp.com",
  projectId: "institute-management-sys-27a8e",
  storageBucket: "institute-management-sys-27a8e.firebasestorage.app",
  messagingSenderId: "465717933850",
  appId: "1:465717933850:web:05e161f8e5485236a19ea3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

