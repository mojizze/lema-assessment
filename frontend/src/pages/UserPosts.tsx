import { useParams, Link, useLocation } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { fetchPostsByUserId, createPost, deletePost } from "../services/posts";
import { LuTrash2, LuPlus } from "react-icons/lu";
import type { User } from "../types/user";
import type { Post } from "../types/post";
import CreatePostModal from "../components/CreatePostModal";

const UserPosts = () => {
  const { userId } = useParams<{ userId: string }>();
  const location = useLocation();
  const user = (location.state as { user?: User })?.user;
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: posts, isLoading: isLoadingPosts } = useQuery({
    queryKey: ["posts", userId],
    queryFn: () => fetchPostsByUserId(userId!),
    enabled: !!userId,
  });

  const createPostMutation = useMutation({
    mutationFn: (data: { title: string; body: string }) =>
      createPost(userId!, data.title, data.body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts", userId] });
      setIsModalOpen(false);
    },
  });

  const deletePostMutation = useMutation({
    mutationFn: (postId: number) => deletePost(postId),
    onMutate: async (postId) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["posts", userId] });

      // Snapshot the previous value
      const previousPosts = queryClient.getQueryData<Post[]>(["posts", userId]);

      // Optimistically update to the new value
      queryClient.setQueryData<Post[]>(["posts", userId], (old) =>
        old?.filter((post) => post.id !== postId)
      );

      // Return a context object with the snapshotted value
      return { previousPosts };
    },
    onError: (_err, _postId, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      queryClient.setQueryData(["posts", userId], context?.previousPosts);
    },
    onSettled: () => {
      // Always refetch after error or success to ensure we have the correct data
      queryClient.invalidateQueries({ queryKey: ["posts", userId] });
    },
  });

  const handleCreatePost = (title: string, body: string) => {
    createPostMutation.mutate({ title, body });
  };

  const handleDeletePost = (postId: number) => {
    deletePostMutation.mutate(postId);
  };

  if (isLoadingPosts) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-600">User data not found</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link to="/" className="hover:text-gray-700">
              Users
            </Link>
          </li>
          <li>&gt;</li>
          <li className="text-gray-900">{user?.name}</li>
        </ol>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-5xl font-bold mb-2">{user?.name}</h1>
        <p className="text-gray-500">
          {user?.email} • {posts?.length || 0} Posts
        </p>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* New Post Card */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex flex-col items-center justify-center p-8 bg-white border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors min-h-[250px]"
        >
          <div className="w-12 h-12 rounded-full border-2 border-gray-400 flex items-center justify-center mb-3">
            <LuPlus size={24} className="text-gray-400" />
          </div>
          <span className="text-base font-medium text-gray-700">New Post</span>
        </button>

        {/* Post Cards */}
        {posts?.map((post) => (
          <div
            key={post.id}
            className="relative p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow min-h-[250px] flex flex-col"
          >
            <button
              onClick={() => handleDeletePost(post.id)}
              className="absolute top-4 right-4 text-red-500 hover:text-red-700"
              aria-label="Delete post"
            >
              <LuTrash2 size={18} />
            </button>

            <h3 className="text-xl font-semibold mb-4 pr-8">{post.title}</h3>
            <p className="text-gray-600 text-sm line-clamp-6 grow">
              {post.body}
            </p>
          </div>
        ))}
      </div>

      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreatePost}
        isSubmitting={createPostMutation.isPending}
      />
    </div>
  );
};

export default UserPosts;
