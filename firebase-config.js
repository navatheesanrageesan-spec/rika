import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDxag--yJooHFd3wlzDetH2SbM8u_L8kok",
  authDomain: "rika-food-5456d.firebaseapp.com",
  projectId: "rika-food-5456d",
  storageBucket: "rika-food-5456d.firebasestorage.app",
  messagingSenderId: "432317022390",
  appId: "1:432317022390:web:5d82a7b9f2ab0fbc06e617"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
