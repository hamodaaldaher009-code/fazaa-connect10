import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDemiQdftYAIy1WuV0GUQ6rNMvGFpWHg3w",
  authDomain: "esasd-a5b16.firebaseapp.com",
  databaseURL: "https://esasd-a5b16-default-rtdb.firebaseio.com",
  projectId: "esasd-a5b16",
  storageBucket: "esasd-a5b16.firebasestorage.app",
  messagingSenderId: "787840683465",
  appId: "1:787840683465:web:52196f202fa94f2da52c18",
  measurementId: "G-KXE2C1FZ75",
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
