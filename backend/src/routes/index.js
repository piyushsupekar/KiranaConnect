import { Router } from "express";

import adsRoutes from "./ads.js";
import notificationsRoutes from "./notifications.js";
import ordersRoutes from "./orders.js";
import storesRoutes from "./stores.js";
import usersRoutes from "./users.js";

const router = Router();

router.use("/ads", adsRoutes);
router.use("/notifications", notificationsRoutes);
router.use("/orders", ordersRoutes);
router.use("/stores", storesRoutes);
router.use("/users", usersRoutes);

export default router;
