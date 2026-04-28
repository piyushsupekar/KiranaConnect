import { firestore } from "../config/firebaseAdmin.js";

export async function listActiveAds(_req, res, next) {
  try {
    const snapshot = await firestore.collection("ads").where("isActive", "==", true).limit(10).get();
    res.json(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    next(error);
  }
}
