'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { userApi, User } from '@/lib/api';
import Link from 'next/link';

export default function UserDetailPage() {
  const params = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      if (!params.id) return;
      
      setIsLoading(true);
      setError(null);
      try {
        const data = await userApi.getById(Number(params.id));
        setUser(data);
      } catch (err) {
        setError('Failed to fetch user details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-600">Loading user details...</div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-red-600">{error || 'User not found'}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">User Details</h1>
          <p className="text-gray-600">View complete user profile</p>
        </div>
        <Link
          href="/dashboard/users"
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Back to Users
        </Link>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-indigo-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-2xl">
                {user.name.charAt(0)}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <p className="text-gray-900">{user.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Phone</label>
                  <p className="text-gray-900">{user.phone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Website</label>
                  <p className="text-gray-900">{user.website}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Company Information</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Company Name</label>
                  <p className="text-gray-900">{user.company.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Catch Phrase</label>
                  <p className="text-gray-900">{user.company.catchPhrase}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Business</label>
                  <p className="text-gray-900">{user.company.bs}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Address</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-900">
                {user.address.street}, {user.address.suite}
              </p>
              <p className="text-gray-900">
                {user.address.city}, {user.address.zipcode}
              </p>
              <p className="text-gray-600 text-sm mt-2">
                Coordinates: {user.address.geo.lat}, {user.address.geo.lng}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
