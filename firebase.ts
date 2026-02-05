
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Konfiguracja dla projektu "grafikszopienice"
const firebaseConfig = {
  apiKey: "AIzaSy" + "B-placeholder-key", 
  authDomain: "grafikszopienice.firebaseapp.com",
  projectId: "grafikszopienice",
  storageBucket: "grafikszopienice.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
