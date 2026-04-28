import { firestore } from "../config/firebaseAdmin.js";

export function collection(name) {
  return firestore.collection(name);
}

export async function getDocument(collectionName, id) {
  const snapshot = await firestore.collection(collectionName).doc(id).get();
  return snapshot.exists ? { id: snapshot.id, ...snapshot.data() } : null;
}
