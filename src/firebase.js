import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAcAVo12_ULtRGlGuJ8zRwezw7vuI3pkSg",
  authDomain: "eshop-4677f.firebaseapp.com",
  projectId: "eshop-4677f",
  storageBucket: "eshop-4677f.firebasestorage.app",
  messagingSenderId: "657760672624",
  appId: "1:657760672624:web:07b1d5c8a0eee7a8000db5",
  measurementId: "G-VEGV8JW2W6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);


export {db,auth};