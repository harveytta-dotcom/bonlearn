'use client';
import PracticePage from '@/components/exercises/PracticePage';

export default function VietnameseReadingPage() {
  return (
    <PracticePage
      title="Đọc hiểu"
      icon="📖"
      backHref="/vietnamese"
      module="vietnamese"
      category="reading"
      dataPath="vietnamese/reading"
    />
  );
}
