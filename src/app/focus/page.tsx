'use client';

import Link from 'next/link';
import ModuleLayout from '@/components/layout/ModuleLayout';
import Card from '@/components/ui/Card';

const games = [
  {
    href: '/focus/schulte',
    icon: '🔢',
    title: 'Bảng Schulte',
    description: 'Tìm số theo thứ tự nhanh nhất có thể',
    color: 'bg-purple-50',
  },
  {
    href: '/focus/memory',
    icon: '🃏',
    title: 'Lật Thẻ Nhớ',
    description: 'Tìm các cặp thẻ giống nhau',
    color: 'bg-pink-50',
  },
  {
    href: '/focus/pattern',
    icon: '🔍',
    title: 'Tìm Quy Luật',
    description: 'Tìm số/hình tiếp theo trong dãy',
    color: 'bg-indigo-50',
  },
];

export default function FocusHub() {
  return (
    <ModuleLayout title="Rèn Luyện Tập Trung" icon="🎯" backHref="/">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {games.map((game) => (
          <Link key={game.href} href={game.href}>
            <Card hoverable className={`${game.color} text-center`}>
              <div className="text-5xl mb-3">{game.icon}</div>
              <h3 className="font-bold text-gray-800 text-lg mb-1">{game.title}</h3>
              <p className="text-sm text-gray-500">{game.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </ModuleLayout>
  );
}
