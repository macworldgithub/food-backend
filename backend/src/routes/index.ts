import { Router } from "express";

import authRoutes from "../routes/auth/auth.routes";
import reviewRoutes from "../routes/review/review.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/review", reviewRoutes);

export default router;