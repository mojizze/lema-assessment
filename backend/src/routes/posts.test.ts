import request from "supertest";
import express, { Application } from "express";
import postsRouter from "../routes/posts";
import { errorHandler } from "../middleware/errorHandler";
import * as postsDb from "../db/posts/posts";

// Create a test app
const createTestApp = (): Application => {
  const app = express();
  app.use(express.json());
  app.use("/posts", postsRouter);
  app.use(errorHandler);
  return app;
};

// Mock the database module
jest.mock("../db/posts/posts");
jest.mock("../db/users/users");

describe("DELETE /posts/:id", () => {
  let app: Application;
  const mockedDeletePost = postsDb.deletePost as jest.MockedFunction<
    typeof postsDb.deletePost
  >;

  beforeEach(() => {
    app = createTestApp();
    jest.clearAllMocks();
  });

  it("should delete a post and return 200 with success message", async () => {
    const postId = "123";
    mockedDeletePost.mockResolvedValue(undefined);

    const response = await request(app).delete(`/posts/${postId}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      message: "Post deleted successfully",
    });
    expect(mockedDeletePost).toHaveBeenCalledWith(postId);
    expect(mockedDeletePost).toHaveBeenCalledTimes(1);
  });

  it("should successfully delete post with numeric ID", async () => {
    const postId = "456";
    mockedDeletePost.mockResolvedValue(undefined);

    const response = await request(app).delete(`/posts/${postId}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      message: "Post deleted successfully",
    });
    expect(mockedDeletePost).toHaveBeenCalledWith(postId);
  });

  it("should successfully delete post with UUID format", async () => {
    const postId = "550e8400-e29b-41d4-a716-446655440000";
    mockedDeletePost.mockResolvedValue(undefined);

    const response = await request(app).delete(`/posts/${postId}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      message: "Post deleted successfully",
    });
    expect(mockedDeletePost).toHaveBeenCalledWith(postId);
  });

  it("should handle database errors gracefully", async () => {
    const postId = "123";
    mockedDeletePost.mockRejectedValue(new Error("Database error"));

    const response = await request(app).delete(`/posts/${postId}`);

    expect(response.status).toBe(500);
    expect(response.body).toHaveProperty("error");
    expect(response.body.error).toBe("Internal server error");
    expect(mockedDeletePost).toHaveBeenCalledWith(postId);
  });

  it("should accept post IDs with special characters", async () => {
    const postId = "abc-123_xyz";
    mockedDeletePost.mockResolvedValue(undefined);

    const response = await request(app).delete(`/posts/${postId}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      message: "Post deleted successfully",
    });
    expect(mockedDeletePost).toHaveBeenCalledWith(postId);
  });
});
