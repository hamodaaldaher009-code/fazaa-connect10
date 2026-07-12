import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  setDoc,
  query,
  orderBy,
  limit,
  where,
  serverTimestamp,
} from "firebase/firestore";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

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

// ─── Timestamp Conversion Helper ────────────────────────────────────────────
// Firestore returns Timestamp objects for serverTimestamp() fields.
// This helper converts them to ISO strings so the UI can use new Date() safely.
function convertTimestamps(data) {
  if (!data) return data;
  const result = { ...data };
  for (const key of Object.keys(result)) {
    const val = result[key];
    if (val && typeof val === "object" && typeof val.toDate === "function") {
      // Firestore Timestamp → ISO string
      result[key] = val.toDate().toISOString();
    } else if (val && typeof val === "object" && val.seconds !== undefined && val.nanoseconds !== undefined) {
      // Serialized Firestore Timestamp {seconds, nanoseconds}
      result[key] = new Date(val.seconds * 1000 + val.nanoseconds / 1000000).toISOString();
    }
  }
  return result;
}

// ─── Generic Firestore Entity Helper ─────────────────────────────────────────
// Mimics the base44 entities API so page components need minimal changes.
function makeEntity(collectionName) {
  return {
    /** Create a new document and return it with its id, including the real server-assigned timestamps */
    async create(data) {
      const ref = await addDoc(collection(db, collectionName), {
        ...data,
        created_date: serverTimestamp(),
        updated_date: serverTimestamp(),
      });
      const snap = await getDoc(ref);
      return { id: ref.id, ...convertTimestamps(snap.data()) };
    },

    /** Update an existing document by id (merge mode - never deletes existing fields) */
    async update(id, data) {
      const ref = doc(db, collectionName, id);
      // Use setDoc with merge to prevent overwriting fields not included in data
      await setDoc(ref, { ...data, updated_date: serverTimestamp() }, { merge: true });
      const snap = await getDoc(ref);
      return { id: snap.id, ...convertTimestamps(snap.data()) };
    },

    /** Get a single document by id */
    async get(id) {
      const snap = await getDoc(doc(db, collectionName, id));
      if (!snap.exists()) return null;
      return { id: snap.id, ...convertTimestamps(snap.data()) };
    },

    /**
     * List documents.
     * @param {string} sortField  e.g. "-updated_date" (leading dash = desc)
     * @param {number} maxDocs
     */
    async list(sortField = "-created_date", maxDocs = 100) {
      let field = sortField;
      let direction = "asc";
      if (field.startsWith("-")) {
        field = field.slice(1);
        direction = "desc";
      }
      const q = query(
        collection(db, collectionName),
        orderBy(field, direction),
        limit(maxDocs)
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...convertTimestamps(d.data()) }));
    },

    /**
     * Filter documents by a simple equality map.
     * e.g. filter({ id: "abc" }) → returns [doc]
     */
    async filter(filters = {}) {
      // Special case: if only filtering by id, just do a get
      if (Object.keys(filters).length === 1 && filters.id) {
        const result = await this.get(filters.id);
        return result ? [result] : [];
      }
      let q = collection(db, collectionName);
      const constraints = Object.entries(filters).map(([k, v]) =>
        where(k, "==", v)
      );
      q = query(q, ...constraints);
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...convertTimestamps(d.data()) }));
    },

    /** Delete a document by id */
    async delete(id) {
      await deleteDoc(doc(db, collectionName, id));
    },
  };
}

// ─── Auth Helper ─────────────────────────────────────────────────────────────
export const firebaseAuth = {
  async loginViaEmailPassword(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  },

  async logout() {
    return signOut(auth);
  },

  async isAuthenticated() {
    return new Promise((resolve) => {
      const unsub = onAuthStateChanged(auth, (user) => {
        unsub();
        resolve(!!user);
      });
    });
  },

  async me() {
    return new Promise((resolve, reject) => {
      const unsub = onAuthStateChanged(auth, (user) => {
        unsub();
        if (user) resolve({ id: user.uid, email: user.email });
        else reject(new Error("Not authenticated"));
      });
    });
  },
};

// ─── Server Time Helper ───────────────────────────────────────────────────────
// Use this instead of `new Date()` when writing any date/time field so the
// stored value reflects Firestore's server clock, not the visitor's device clock.
export { serverTimestamp };

// ─── Entities ─────────────────────────────────────────────────────────────────
export const firestoreEntities = {
  CardApplication: makeEntity("CardApplication"),
  BenefitCategory: makeEntity("BenefitCategory"),
  MembershipTier: makeEntity("MembershipTier"),
};
