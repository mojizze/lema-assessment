import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPostsByUserId, createPost, deletePost } from "../services/posts";
import type { Post } from "../types/post";

export const usePosts = (userId: string | undefined) => {
  const queryClient = useQueryClient();

  const postsQuery = useQuery({
    queryKey: ["posts", userId],
    queryFn: () => fetchPostsByUserId(userId!),
    enabled: !!userId,
  });

  const createPostMutation = useMutation({
    mutationFn: (data: { title: string; body: string }) =>
      createPost(userId!, data.title, data.body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts", userId] });
    },
  });

  const deletePostMutation = useMutation({
    mutationFn: (postId: number) => deletePost(postId),
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: ["posts", userId] });

      const previousPosts = queryClient.getQueryData<Post[]>(["posts", userId]);

      queryClient.setQueryData<Post[]>(["posts", userId], (old) =>
        old?.filter((post) => post.id !== postId)
      );

      return { previousPosts };
    },
    onError: (_err, _postId, context) => {
      queryClient.setQueryData(["posts", userId], context?.previousPosts);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["posts", userId] });
    },
  });

  return {
    posts: postsQuery.data,
    isLoading: postsQuery.isLoading,
    error: postsQuery.error,
    createPost: createPostMutation.mutate,
    isCreating: createPostMutation.isPending,
    deletePost: deletePostMutation.mutate,
    isDeleting: deletePostMutation.isPending,
  };
};
