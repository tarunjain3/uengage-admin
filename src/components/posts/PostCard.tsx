import { Post } from '@/lib/api';

interface PostCardProps {
  post: Post;
  onPostClick?: (post: Post) => void;
}

export default function PostCard({ post, onPostClick }: PostCardProps) {
  const truncatedBody = post.body.length > 100 
    ? `${post.body.substring(0, 100)}...` 
    : post.body;

  return (
    <div 
      className="bg-white shadow rounded-lg p-6 cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => onPostClick?.(post)}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {post.title}
      </h3>
      <p className="text-gray-600 text-sm mb-4">
        {truncatedBody}
      </p>
      <div className="flex justify-between items-center text-xs text-gray-500">
        <span>Post ID: {post.id}</span>
        <span>User ID: {post.userId}</span>
      </div>
    </div>
  );
}
