import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";

import { db } from "./firebase";
import { COLLECTIONS } from "../constants/firebaseCollections";
import { normalizeIndianPhone } from "../utils/formatters";

export async function upsertUser(userId, payload) {
  const ref = doc(db, COLLECTIONS.users, userId);
  const snapshot = await getDoc(ref);
  const data = {
    ...payload,
    phone: normalizeIndianPhone(payload.phone || ""),
    updatedAt: serverTimestamp()
  };

  if (snapshot.exists()) {
    await updateDoc(ref, data);
    return { id: userId, ...snapshot.data(), ...data };
  }

  await setDoc(ref, {
    ...data,
    savedAddresses: [],
    preferredStores: [],
    createdAt: serverTimestamp()
  });
  return { id: userId, ...data };
}

export async function getUserProfile(userId) {
  const snapshot = await getDoc(doc(db, COLLECTIONS.users, userId));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}
