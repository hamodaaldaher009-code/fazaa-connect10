import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAoQLPeg1cEMiX7cqemczMYRuMJLEBud6Q",
  authDomain: "artv-a004f.firebaseapp.com",
  databaseURL: "https://artv-a004f-default-rtdb.firebaseio.com",
  projectId: "artv-a004f",
  storageBucket: "artv-a004f.firebasestorage.app",
  messagingSenderId: "793533215100",
  appId: "1:793533215100:web:1c131c488cc82787e5b4f9",
  measurementId: "G-539BNZVSQK",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const realtimeDb = getDatabase(app);

// Firestore entity helper
export const makeEntity = (collectionName: string) => ({
  create: async (data: any) => {
    return await addDoc(collection(db, collectionName), {
      ...data,
      createdAt: new Date(),
    });
  },
  query: async (field: string, value: any) => {
    const q = query(collection(db, collectionName), where(field, "==", value));
    return await getDocs(q);
  },
});

export default app;
