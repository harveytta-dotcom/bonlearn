'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { href: '/', icon: '🏠', label: 'Trang chủ' },
  { href: '/focus', icon: '🎯', label: 'Tập trung' },
  { href: '/math', icon: '🔢', label: 'Toán' },
  { href: '/vietnamese', icon: '📖', label: 'Tiếng Việt' },
  { href: '/english', icon: '🔤', label: 'Tiếng Anh' },
  { href: '/achievements', icon: '🏆', label: 'Thành tích' },
  { href: '/profile', icon: '👤', label: 'Hồ sơ' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-20 lg:w-56 bg-white border-r border-gray-100 shadow-sm z-40 flex flex-col">
      <div className="p-4 text-center border-b border-gray-100">
        <Link href="/" className="text-2xl font-bold text-blue-600 lg:text-xl">
          <span className="lg:hidden">B</span>
          <span className="hidden lg:inline">Bon Learn</span>
        </Link>
      </div>
      <nav className="flex-1 py-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="hidden lg:inline text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
