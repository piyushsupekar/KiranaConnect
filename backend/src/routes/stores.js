import { Router } from "express";

import { getFeaturedStores, updateStoreFlags } from "../controllers/storesController.js";

const router = Router();

router.get("/featured", getFeaturedStores);
router.patch("/:storeId/flags", updateStoreFlags);

export default router;
