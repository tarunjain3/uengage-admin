import Link from 'next/link';
import { User } from '@/lib/api';

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-lg">
              {user.name.charAt(0)}
            </span>
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <Link 
            href={`/dashboard/users/${user.id}`}
            className="text-lg font-medium text-gray-900 hover:text-indigo-600"
          >
            {user.name}
          </Link>
          <p className="text-sm text-gray-500">{user.email}</p>
          <p className="text-sm text-gray-500">{user.phone}</p>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-sm text-gray-600">
          <span className="font-medium">Company:</span> {user.company.name}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-medium">Website:</span> {user.website}
        </p>
      </div>
    </div>
  );
}
