'use client';
import PracticePage from '@/components/exercises/PracticePage';

export default function VietnameseGrammarPage() {
  return (
    <PracticePage
      title="Ngữ pháp"
      icon="✏️"
      backHref="/vietnamese"
      module="vietnamese"
      category="grammar"
      dataPath="vietnamese/grammar"
    />
  );
}
