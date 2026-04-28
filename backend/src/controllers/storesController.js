import { firestore } from "../config/firebaseAdmin.js";

export async function getFeaturedStores(_req, res, next) {
  try {
    const snapshot = await firestore.collection("stores").where("isFeatured", "==", true).limit(20).get();
    res.json(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    next(error);
  }
}

export async function updateStoreFlags(req, res, next) {
  try {
    const { storeId } = req.params;
    const allowed = ["isFeatured", "isPremium"];
    const payload = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    await firestore.collection("stores").doc(storeId).update(payload);
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
}
