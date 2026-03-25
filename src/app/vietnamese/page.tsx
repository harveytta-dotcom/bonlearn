'use client';

import Link from 'next/link';
import ModuleLayout from '@/components/layout/ModuleLayout';
import Card from '@/components/ui/Card';

const categories = [
  { href: '/vietnamese/reading', icon: '📖', title: 'Đọc hiểu', description: 'Đọc đoạn văn và trả lời câu hỏi', color: 'bg-green-50' },
  { href: '/vietnamese/vocabulary', icon: '📝', title: 'Từ vựng', description: 'Đồng nghĩa, trái nghĩa, nghĩa của từ', color: 'bg-emerald-50' },
  { href: '/vietnamese/grammar', icon: '✏️', title: 'Ngữ pháp', description: 'Loại câu, từ loại, dấu câu', color: 'bg-teal-50' },
];

export default function VietnameseHub() {
  return (
    <ModuleLayout title="Tiếng Việt" icon="📖" backHref="/">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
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
