import { Router } from "express";

import { sendOrderNotification } from "../controllers/notificationsController.js";

const router = Router();

router.post("/order", sendOrderNotification);

export default router;
