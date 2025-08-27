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
      className="bg-white shadow rounded p-4 cursor-pointer hover:shadow-md"
      onClick={() => onPostClick?.(post)}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {post.title}
      </h3>
      <p className="text-gray-600 text-sm">
        {truncatedBody}
      </p>
    </div>
  );
}
