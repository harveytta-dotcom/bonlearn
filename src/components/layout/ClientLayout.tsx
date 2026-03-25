'use client';

import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Sidebar />
      <TopBar />
      <main className="ml-20 lg:ml-56 mt-16 p-6">
        {children}
      </main>
    </>
  );
}
