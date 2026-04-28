import {
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from "firebase/firestore";

import { db } from "./firebase";
import { COLLECTIONS } from "../constants/firebaseCollections";

export async function createStore(payload) {
  const ref = await addDoc(collection(db, COLLECTIONS.stores), {
    ...payload,
    isOnline: true,
    isBusy: false,
    busyUntil: null,
    deliveryRadiusMeters: payload.deliveryRadiusMeters || 500,
    rating: 0,
    totalRatings: 0,
    isFeatured: false,
    isPremium: false,
    createdAt: serverTimestamp()
  });
  return ref.id;
}

export function listenToStore(storeId, callback) {
  return onSnapshot(doc(db, COLLECTIONS.stores, storeId), (snapshot) => {
    callback(snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null);
  });
}

export function listenToNearbyStores(callback) {
  const storesQuery = query(
    collection(db, COLLECTIONS.stores),
    where("isOnline", "==", true),
    orderBy("isFeatured", "desc")
  );

  return onSnapshot(storesQuery, (snapshot) => {
    callback(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
  });
}

export async function getStore(storeId) {
  const snapshot = await getDoc(doc(db, COLLECTIONS.stores, storeId));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export function updateStore(storeId, payload) {
  return updateDoc(doc(db, COLLECTIONS.stores, storeId), payload);
}
