import { messaging } from "../config/firebaseAdmin.js";

export async function sendPushNotification({ token, title, body, data = {} }) {
  if (!token) {
    const error = new Error("FCM token is required");
    error.status = 400;
    throw error;
  }

  const message = {
    token,
    notification: { title, body },
    data,
    android: {
      priority: "high",
      notification: {
        channelId: "orders",
        sound: "default"
      }
    },
    apns: {
      payload: {
        aps: {
          sound: "default"
        }
      }
    }
  };

  if (process.env.FCM_DRY_RUN === "true") {
    return { ok: true, dryRun: true, message };
  }

  const id = await messaging.send(message);
  return { ok: true, id };
}
