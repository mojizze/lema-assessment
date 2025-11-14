import { Router, Request, Response } from "express";
import { getPosts, deletePost, createPost } from "../db/posts/posts";
import { getUserById } from "../db/users/users";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId?.toString();

    if (!userId) {
      res.status(400).send({ error: "userId is required" });
      return;
    }

    if (typeof userId !== "string" || userId.trim().length === 0) {
      res.status(400).send({ error: "userId must be a non-empty string" });
      return;
    }

    const posts = await getPosts(userId);
    res.send(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).send({ error: "Failed to fetch posts" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  const { userId, title, body } = req.body;

  // Validate required fields
  if (!userId || !title || !body) {
    res.status(400).send({
      error: "Missing required fields",
      required: ["userId", "title", "body"],
    });
    return;
  }

  // Validate field types and content
  if (
    typeof userId !== "string" ||
    typeof title !== "string" ||
    typeof body !== "string"
  ) {
    res.status(400).send({ error: "All fields must be strings" });
    return;
  }

  if (title.trim().length === 0) {
    res.status(400).send({ error: "Title cannot be empty" });
    return;
  }

  if (body.trim().length === 0) {
    res.status(400).send({ error: "Body cannot be empty" });
    return;
  }

  try {
    // Validate that user exists
    const user = await getUserById(userId);
    if (!user) {
      res.status(404).send({ error: "User not found" });
      return;
    }

    const newPost = await createPost(userId, title.trim(), body.trim());
    res.status(201).send(newPost);
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).send({ error: "Failed to create post" });
  }
});

router.delete("/:id", async (req: Request, res: Response) => {
  const id = req.params.id;

  if (!id) {
    res.status(400).send({ error: "Post ID is required" });
    return;
  }

  if (typeof id !== "string" || id.trim().length === 0) {
    res.status(400).send({ error: "Post ID must be a non-empty string" });
    return;
  }

  try {
    await deletePost(id);
    res.status(200).send({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).send({ error: "Failed to delete post" });
  }
});

export default router;
