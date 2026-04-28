import { Router } from "express";

import { listActiveAds } from "../controllers/adsController.js";

const router = Router();

router.get("/", listActiveAds);

export default router;
