import { firestore } from "../config/firebaseAdmin.js";

export async function getUser(req, res, next) {
  try {
    const snapshot = await firestore.collection("users").doc(req.params.userId).get();
    if (!snapshot.exists) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.json({ id: snapshot.id, ...snapshot.data() });
  } catch (error) {
    next(error);
  }
}
