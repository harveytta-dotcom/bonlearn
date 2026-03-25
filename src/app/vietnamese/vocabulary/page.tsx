'use client';
import PracticePage from '@/components/exercises/PracticePage';

export default function VietnameseVocabularyPage() {
  return (
    <PracticePage
      title="Từ vựng"
      icon="📝"
      backHref="/vietnamese"
      module="vietnamese"
      category="vocabulary"
      dataPath="vietnamese/vocabulary"
    />
  );
}
