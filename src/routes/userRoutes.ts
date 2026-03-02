import { Router } from "express";
import {
  registerHandler,
  loginHandler,
  getProfileHandler,
  refreshTokenHandler,
} from "../controllers/userController";
import { authenticate } from "../middlewares/authMiddleware";

const router = Router();

router.post("/register", registerHandler);
router.post("/login", loginHandler);
router.post("/refresh-token", refreshTokenHandler);
router.get("/profile", authenticate, getProfileHandler);

export default router;
