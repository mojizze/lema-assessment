import { Request, Response } from "express";
import { getPosts, deletePost, createPost } from "../db/posts/posts";
import { getUserById } from "../db/users/users";
import { AppError } from "../middleware/errorHandler";

export const getPostsByUserId = async (req: Request, res: Response) => {
  const userId = req.query.userId?.toString();

  if (!userId) {
    throw new AppError(400, "userId is required");
  }

  if (userId.trim().length === 0) {
    throw new AppError(400, "userId must be a non-empty string");
  }

  const posts = await getPosts(userId);
  res.json(posts);
};

export const createNewPost = async (req: Request, res: Response) => {
  const { userId, title, body } = req.body;

  if (!userId || !title || !body) {
    throw new AppError(400, "Missing required fields: userId, title, body");
  }

  if (
    typeof userId !== "string" ||
    typeof title !== "string" ||
    typeof body !== "string"
  ) {
    throw new AppError(400, "All fields must be strings");
  }

  if (title.trim().length === 0) {
    throw new AppError(400, "Title cannot be empty");
  }

  if (body.trim().length === 0) {
    throw new AppError(400, "Body cannot be empty");
  }

  const user = await getUserById(userId);
  if (!user) {
    throw new AppError(404, "User not found");
  }

  const newPost = await createPost(userId, title.trim(), body.trim());
  res.status(201).json(newPost);
};

export const deletePostById = async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!id || id.trim().length === 0) {
    throw new AppError(400, "Post ID is required");
  }

  await deletePost(id);
  res.json({ message: "Post deleted successfully" });
};
