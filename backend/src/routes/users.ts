import { Router } from "express";
import { getAllUsers, getUserCount } from "../controllers/usersController";
import { asyncHandler } from "../middleware/asyncHandler";

const router = Router();

router.get("/", asyncHandler(getAllUsers));
router.get("/count", asyncHandler(getUserCount));

export default router;
