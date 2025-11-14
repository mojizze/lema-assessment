import { connection } from "../connection";
import { selectPostsTemplate, deletePostTemplate } from "./query-tamplates";
import { Post } from "./types";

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
