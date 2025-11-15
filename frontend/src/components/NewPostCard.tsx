import { LuPlus } from "react-icons/lu";

interface NewPostCardProps {
  onClick: () => void;
}

const NewPostCard = ({ onClick }: NewPostCardProps) => {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center p-8 bg-white border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors min-h-[250px]"
    >
      <div className="w-12 h-12 rounded-full border-2 border-gray-400 flex items-center justify-center mb-3">
        <LuPlus size={24} className="text-gray-400" />
      </div>
      <span className="text-base font-medium text-gray-700">New Post</span>
    </button>
  );
};

export default NewPostCard;
