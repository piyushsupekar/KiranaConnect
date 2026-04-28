import { Router } from "express";

import { updateOrderStatus } from "../controllers/ordersController.js";
import { validate } from "../middleware/validate.js";
import { orderStatusSchema } from "../utils/validators.js";

const router = Router();

router.patch("/:orderId/status", validate(orderStatusSchema), updateOrderStatus);

export default router;
