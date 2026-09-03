import { Router } from "express";

import authRoutes from "../routes/auth/auth.routes";
import reviewRoutes from "../routes/review/review.routes";
import uploadRoutes from "../routes/upload/upload.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/review", reviewRoutes);
router.use("/", uploadRoutes);

export default router;