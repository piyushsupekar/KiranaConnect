import { Router } from "express";

import { getUser } from "../controllers/usersController.js";

const router = Router();

router.get("/:userId", getUser);

export default router;
