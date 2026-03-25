'use client';

import { ReactNode } from 'react';
import Link from 'next/link';

interface ModuleLayoutProps {
  title: string;
  icon: string;
  backHref?: string;
  children: ReactNode;
}

export default function ModuleLayout({ title, icon, backHref, children }: ModuleLayoutProps) {
  return (
    <div className="min-h-screen">
      <div className="flex items-center gap-3 mb-6">
        {backHref && (
          <Link
            href={backHref}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            ←
          </Link>
        )}
        <span className="text-3xl">{icon}</span>
        <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
      </div>
      {children}
    </div>
  );
}
