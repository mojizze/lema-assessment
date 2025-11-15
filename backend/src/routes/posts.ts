import { Router } from "express";
import {
  getPostsByUserId,
  createNewPost,
  deletePostById,
} from "../controllers/postsController";
import { asyncHandler } from "../middleware/asyncHandler";

const router = Router();

router.get("/", asyncHandler(getPostsByUserId));
router.post("/", asyncHandler(createNewPost));
router.delete("/:id", asyncHandler(deletePostById));

export default router;
