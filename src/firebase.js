import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDL5AlOCiOfePHkxCGY8hIXj7cFd6XjE_s",
  authDomain: "reactapp-7bd29.firebaseapp.com",
  databaseURL: "https://reactapp-7bd29-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "reactapp-7bd29",
  storageBucket: "reactapp-7bd29.firebasestorage.app",
  messagingSenderId: "715175720580",
  appId: "1:715175720580:web:87fa5518e6dacadd58f4d1"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);