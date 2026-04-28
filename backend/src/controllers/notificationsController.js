import { sendPushNotification } from "../services/notificationService.js";

export async function sendOrderNotification(req, res, next) {
  try {
    const result = await sendPushNotification(req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
}
