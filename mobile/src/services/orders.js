import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from "firebase/firestore";

import { db } from "./firebase";
import { COLLECTIONS } from "../constants/firebaseCollections";
import { ORDER_STATUS } from "../constants/roles";

export async function createOrder(payload) {
  const ref = await addDoc(collection(db, COLLECTIONS.orders), {
    ...payload,
    items: payload.items || [],
    status: ORDER_STATUS.pending,
    totalAmount: 0,
    paymentConfirmedByCustomer: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return ref.id;
}

export function listenToOrder(orderId, callback) {
  return onSnapshot(doc(db, COLLECTIONS.orders, orderId), (snapshot) => {
    callback(snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null);
  });
}

export function listenToStoreOrders(storeId, callback) {
  const ordersQuery = query(
    collection(db, COLLECTIONS.orders),
    where("storeId", "==", storeId),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(ordersQuery, (snapshot) => {
    callback(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
  });
}

export function listenToCustomerOrders(customerId, callback) {
  const ordersQuery = query(
    collection(db, COLLECTIONS.orders),
    where("customerId", "==", customerId),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(ordersQuery, (snapshot) => {
    callback(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
  });
}

export function updateOrder(orderId, payload) {
  return updateDoc(doc(db, COLLECTIONS.orders, orderId), {
    ...payload,
    updatedAt: serverTimestamp()
  });
}
