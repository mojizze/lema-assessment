import { LuTrash2 } from "react-icons/lu";
import type { Post } from "../types/post";

interface PostCardProps {
  post: Post;
  onDelete: (postId: number) => void;
}

const PostCard = ({ post, onDelete }: PostCardProps) => {
  return (
    <div className="relative p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow min-h-[250px] flex flex-col">
      <button
        onClick={() => onDelete(post.id)}
        className="absolute top-4 right-4 text-red-500 hover:text-red-700"
        aria-label="Delete post"
      >
        <LuTrash2 size={18} />
      </button>

      <h3 className="text-xl font-semibold mb-4 pr-8">{post.title}</h3>
      <p className="text-gray-600 text-sm line-clamp-6 grow">{post.body}</p>
    </div>
  );
};

export default PostCard;
