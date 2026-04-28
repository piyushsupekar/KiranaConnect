import { firestore } from "../config/firebaseAdmin.js";

export async function updateOrderStatus(req, res, next) {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    await firestore.collection("orders").doc(orderId).update({
      status,
      updatedAt: new Date()
    });

    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
}
