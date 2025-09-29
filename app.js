// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getDatabase, ref, push, set } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB0DfEb2GcGbLTPknwyk3nRrh3j5HsFewk",
  authDomain: "ledet-1af1e.firebaseapp.com",
  databaseURL: "https://ledet-1af1e-default-rtdb.firebaseio.com", // ✅ important for realtime db
  projectId: "ledet-1af1e",
  storageBucket: "ledet-1af1e.firebasestorage.app",
  messagingSenderId: "586775157061",
  appId: "1:586775157061:web:ab2cff377bc0455b56c62c",
  measurementId: "G-94BBE6N64Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// 📌 CREATE (Add only name)
window.addUser = async function () {
  const name = document.getElementById("nameInput").value;

  if (!name) {
    alert("Please enter a name first.");
    return;
  }

  try {
    // create new unique entry under "users"
    const newUserRef = push(ref(db, "users"));
    await set(newUserRef, { name });

    alert("✅ User added with name: " + name);
    document.getElementById("nameInput").value = ""; // clear input
  } catch (e) {
    console.error("❌ Error adding user: ", e);
    alert("Error adding user, check console.");
  }
};

