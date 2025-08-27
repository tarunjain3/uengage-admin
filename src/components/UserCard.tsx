import Link from 'next/link';
import { User } from '@/lib/api';

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <Link href={`/dashboard/users/${user.id}`}>
      <div className="bg-white shadow rounded p-4 hover:shadow-md cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold">
              {user.name.charAt(0)}
            </span>
          </div>
          <div>
            <div className="text-lg font-medium text-gray-900 hover:text-blue-600">
              {user.name}
            </div>
            <p className="text-sm text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-600">{user.phone}</p>
          </div>
        </div>
        <div className="mt-3">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Company:</span> {user.company.name}
          </p>
        </div>
      </div>
    </Link>
  );
}
