import { useState } from "react";
import { LuPencil } from "react-icons/lu";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, body: string) => void;
  isSubmitting?: boolean;
}

const CreatePostModal = ({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
}: CreatePostModalProps) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && body.trim()) {
      onSubmit(title, body);
      setTitle("");
      setBody("");
    }
  };

  const handleClose = () => {
    onClose();
    setTitle("");
    setBody("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-12">
        <h2 className="text-5xl font-bold mb-12">New post</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-8">
            <label
              htmlFor="title"
              className="block text-base font-normal text-gray-900 mb-3"
            >
              Post title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your post a title"
              className="w-full px-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-400"
              required
            />
          </div>
          <div className="mb-10">
            <label
              htmlFor="body"
              className="block text-base font-normal text-gray-900 mb-3"
            >
              Post body
            </label>
            <div className="relative">
              <textarea
                id="body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write something mind-blowing"
                rows={8}
                className="w-full px-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none placeholder:text-gray-400"
                required
              />
              <LuPencil
                className="absolute bottom-4 right-4 text-gray-400"
                size={20}
              />
            </div>
          </div>
          <div className="flex gap-4 justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="px-8 py-3 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-3 text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? "Publishing..." : "Publish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;
