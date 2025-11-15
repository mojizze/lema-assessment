import { useParams, useLocation } from "react-router-dom";
import { useState } from "react";
import type { User } from "../types/user";
import { usePosts } from "../hooks/usePosts";
import CreatePostModal from "../components/CreatePostModal";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import Breadcrumb from "../components/Breadcrumb";
import PostCard from "../components/PostCard";
import NewPostCard from "../components/NewPostCard";

const UserPosts = () => {
  const { userId } = useParams<{ userId: string }>();
  const location = useLocation();
  const user = (location.state as { user?: User })?.user;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { posts, isLoading, createPost, isCreating, deletePost } =
    usePosts(userId);

  const handleCreatePost = (title: string, body: string) => {
    createPost({ title, body });
    setIsModalOpen(false);
  };

  if (!user) {
    return <ErrorMessage message="User data not found" />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb
        items={[{ label: "Users", href: "/" }, { label: user.name }]}
      />

      <div className="mb-8">
        <h1 className="text-5xl font-semibold mb-2">{user.name}</h1>
        <p className="text-gray-500">
          {user.email} • {posts?.length || 0} Posts
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <NewPostCard onClick={() => setIsModalOpen(true)} />

          {posts?.map((post) => (
            <PostCard key={post.id} post={post} onDelete={deletePost} />
          ))}
        </div>
      )}

      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreatePost}
        isSubmitting={isCreating}
      />
    </div>
  );
};

export default UserPosts;
