// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCKVntUgkkjdxE9rrsrY2DxRGi6RxeTbu8",
  authDomain: "myreactapp-dd885.firebaseapp.com",
  projectId: "myreactapp-dd885",
  storageBucket: "myreactapp-dd885.firebasestorage.app",
  messagingSenderId: "1036907114452",
  appId: "1:1036907114452:web:b24e35f80d7620cb3df041",
  measurementId: "G-LTDBLWB0ZZ",
};

const app = initializeApp(firebaseConfig);
getAnalytics(app); // ixtiyoriy

export const auth = getAuth(app);
