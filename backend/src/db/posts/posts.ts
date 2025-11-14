import { connection } from "../connection";
import {
  selectPostsTemplate,
  deletePostTemplate,
  insertPostTemplate,
} from "./query-tamplates";
import { Post } from "./types";
import { randomUUID } from "crypto";

export const getPosts = (userId: string): Promise<Post[]> =>
  new Promise((resolve, reject) => {
    connection.all(selectPostsTemplate, [userId], (error, results) => {
      if (error) {
        reject(error);
      }
      resolve(results as Post[]);
    });
  });

export const deletePost = (id: string): Promise<void> =>
  new Promise((resolve, reject) => {
    connection.run(deletePostTemplate, [id], (error) => {
      if (error) {
        reject(error);
      }
      resolve();
    });
  });

export const createPost = (
  userId: string,
  title: string,
  body: string
): Promise<Post> =>
  new Promise((resolve, reject) => {
    const id = randomUUID();
    const created_at = new Date().toISOString();

    connection.serialize(() => {
      connection.run(
        insertPostTemplate,
        [id, userId, title, body, created_at],
        function (error) {
          if (error) {
            console.error("Error inserting post:", error);
            reject(error);
          } else {
            console.log("Post inserted successfully with ID:", id);
            resolve({
              id: id as any,
              user_id: userId as any,
              title,
              body,
              created_at,
            });
          }
        }
      );
    });
  });
