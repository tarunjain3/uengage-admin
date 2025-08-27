'use client';

import { useState } from 'react';
import { MenuIcon } from '@/assets/icons';
import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex h-screen">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="bg-white shadow border-b">
            <div className="flex items-center h-16 px-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 rounded text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              >
                <MenuIcon />
              </button>
              
              <div className="flex items-center">
                <h2 className="text-lg font-medium text-gray-900">Dashboard</h2>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-4">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
