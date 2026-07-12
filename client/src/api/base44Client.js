// ─── Firebase Firestore replacement for the former base44 client ──────────────
// All pages import `base44` from this file and call:
//   base44.entities.CardApplication.create(data)
//   base44.entities.CardApplication.update(id, data)
//   base44.entities.CardApplication.filter({ id })
//   base44.entities.CardApplication.list("-updated_date", 100)
//   base44.auth.loginViaEmailPassword(email, password)
//   base44.auth.logout()
//   base44.auth.isAuthenticated()
//   base44.auth.me()
// This shim maps those calls to Firebase Firestore / Firebase Auth.

import { firestoreEntities, firebaseAuth, serverTimestamp } from "@/lib/firebase";

export const base44 = {
  entities: firestoreEntities,
  auth: firebaseAuth,
};

// Use as the value of any date/time field passed to create()/update() so it is
// stamped with Firestore's server clock instead of the visitor's device clock.
export const SERVER_TIME = serverTimestamp;
