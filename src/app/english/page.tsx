'use client';

import Link from 'next/link';
import ModuleLayout from '@/components/layout/ModuleLayout';
import Card from '@/components/ui/Card';

const categories = [
  { href: '/english/vocabulary', icon: '🔤', title: 'Vocabulary', description: 'Học từ vựng theo chủ đề', color: 'bg-orange-50' },
  { href: '/english/reading', icon: '📖', title: 'Reading', description: 'Đọc hiểu đoạn văn tiếng Anh', color: 'bg-amber-50' },
  { href: '/english/grammar', icon: '📏', title: 'Grammar', description: 'Ngữ pháp cơ bản', color: 'bg-yellow-50' },
  { href: '/english/sentences', icon: '📋', title: 'Sentences', description: 'Đặt câu và sửa lỗi', color: 'bg-red-50' },
];

export default function EnglishHub() {
  return (
    <ModuleLayout title="Tiếng Anh" icon="🔤" backHref="/">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {categories.map((cat) => (
          <Link key={cat.href} href={cat.href}>
            <Card hoverable className={`${cat.color} text-center`}>
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="font-bold text-gray-800 text-lg mb-1">{cat.title}</h3>
              <p className="text-sm text-gray-500">{cat.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </ModuleLayout>
  );
}
