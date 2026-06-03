import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "charged-welder-7tgzl",
  appId: "1:520946651685:web:7762daddfde4fdb7f465cc",
  apiKey: "AIzaSyBohq3SG7brhFqp0kBW92fuTA2xHGXLtGE",
  authDomain: "charged-welder-7tgzl.firebaseapp.com",
  storageBucket: "charged-welder-7tgzl.firebasestorage.app",
  messagingSenderId: "520946651685",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
