'use client';

import Link from 'next/link';
import ModuleLayout from '@/components/layout/ModuleLayout';
import Card from '@/components/ui/Card';

const categories = [
  {
    href: '/math/practice?category=arithmetic',
    icon: '🔢',
    title: 'Số học',
    description: 'Cộng, trừ, nhân, chia, bội, ước',
    color: 'bg-blue-50',
  },
  {
    href: '/math/practice?category=geometry',
    icon: '📐',
    title: 'Hình học',
    description: 'Chu vi, diện tích, ghép hình',
    color: 'bg-green-50',
  },
  {
    href: '/math/practice?category=logic',
    icon: '🧩',
    title: 'Logic & Suy luận',
    description: 'Suy luận, đếm, tổ hợp',
    color: 'bg-purple-50',
  },
  {
    href: '/math/practice?category=patterns',
    icon: '🔍',
    title: 'Quy luật & Dãy số',
    description: 'Tìm quy luật, hoàn thành dãy',
    color: 'bg-orange-50',
  },
];

const contests = [
  { type: 'imas', name: 'IMAS', icon: '🏅' },
  { type: 'kangaroo', name: 'Kangaroo', icon: '🦘' },
  { type: 'sasmo', name: 'SASMO', icon: '🌟' },
  { type: 'seamo', name: 'SEAMO', icon: '🌊' },
];

export default function MathHub() {
  return (
    <ModuleLayout title="Toán Tư Duy" icon="🔢" backHref="/">
      <h2 className="text-lg font-semibold text-gray-600 mb-4">Luyện theo chủ đề</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {categories.map((cat) => (
          <Link key={cat.href} href={cat.href}>
            <Card hoverable className={cat.color}>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{cat.icon}</span>
                <div>
                  <h3 className="font-bold text-gray-800">{cat.title}</h3>
                  <p className="text-sm text-gray-500">{cat.description}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-gray-600 mb-4">Luyện theo kỳ thi</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {contests.map((contest) => (
          <Link key={contest.type} href={`/math/contest/${contest.type}`}>
            <Card hoverable className="text-center bg-yellow-50">
              <div className="text-3xl mb-2">{contest.icon}</div>
              <div className="font-bold text-gray-800">{contest.name}</div>
            </Card>
          </Link>
        ))}
      </div>

      <Link href="/math/daily">
        <Card hoverable className="bg-gradient-to-r from-red-50 to-orange-50">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🔥</span>
            <div>
              <h3 className="font-bold text-gray-800">Thử thách hàng ngày</h3>
              <p className="text-sm text-gray-500">5 câu hỏi mỗi ngày - nhận bonus điểm!</p>
            </div>
          </div>
        </Card>
      </Link>
    </ModuleLayout>
  );
}
