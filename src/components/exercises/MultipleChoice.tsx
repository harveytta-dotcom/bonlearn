'use client';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

const OPTION_COLORS = [
  { bg: 'bg-blue-50 hover:bg-blue-100 border-blue-200', label: 'bg-blue-500' },
  { bg: 'bg-purple-50 hover:bg-purple-100 border-purple-200', label: 'bg-purple-500' },
  { bg: 'bg-orange-50 hover:bg-orange-100 border-orange-200', label: 'bg-orange-500' },
  { bg: 'bg-teal-50 hover:bg-teal-100 border-teal-200', label: 'bg-teal-500' },
];

interface MultipleChoiceProps {
  question: string;
  options: string[];
  onAnswer: (selectedIndex: number) => void;
  disabled?: boolean;
  selectedAnswer: number | null;
  correctAnswer: number;
  showResult: boolean;
}

export default function MultipleChoice({
  question,
  options,
  onAnswer,
  disabled = false,
  selectedAnswer,
  correctAnswer,
  showResult,
}: MultipleChoiceProps) {
  function getOptionClasses(index: number): string {
    const base =
      'w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 font-medium text-lg';

    if (showResult) {
      if (index === correctAnswer) {
        return `${base} border-green-400 bg-green-50 text-green-800 ring-2 ring-green-300`;
      }
      if (index === selectedAnswer && selectedAnswer !== correctAnswer) {
        return `${base} border-red-400 bg-red-50 text-red-800 ring-2 ring-red-300`;
      }
      return `${base} border-gray-200 bg-gray-50 text-gray-400 opacity-60`;
    }

    if (index === selectedAnswer) {
      return `${base} border-blue-400 bg-blue-100 text-blue-800 ring-2 ring-blue-300 scale-[1.02]`;
    }

    if (disabled) {
      return `${base} border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed`;
    }

    return `${base} ${OPTION_COLORS[index]?.bg ?? 'bg-gray-50 border-gray-200'} text-gray-800 cursor-pointer active:scale-[0.98] hover:shadow-md`;
  }

  function getLabelClasses(index: number): string {
    const base =
      'flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-base';

    if (showResult) {
      if (index === correctAnswer) return `${base} bg-green-500`;
      if (index === selectedAnswer && selectedAnswer !== correctAnswer)
        return `${base} bg-red-500`;
      return `${base} bg-gray-300`;
    }

    return `${base} ${OPTION_COLORS[index]?.label ?? 'bg-gray-500'}`;
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Question */}
      <div className="mb-6 p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
        <p className="text-xl font-semibold text-gray-800 leading-relaxed text-center">
          {question}
        </p>
      </div>

      {/* Options */}
      <div className="grid gap-3">
        {options.map((option, index) => (
          <button
            key={index}
            className={getOptionClasses(index)}
            onClick={() => onAnswer(index)}
            disabled={disabled || showResult}
          >
            <span className={getLabelClasses(index)}>
              {OPTION_LABELS[index]}
            </span>
            <span className="flex-1">{option}</span>
            {showResult && index === correctAnswer && (
              <span className="text-2xl flex-shrink-0" aria-label="correct">
                &#10003;
              </span>
            )}
            {showResult &&
              index === selectedAnswer &&
              selectedAnswer !== correctAnswer && (
                <span className="text-2xl flex-shrink-0" aria-label="wrong">
                  &#10007;
                </span>
              )}
          </button>
        ))}
      </div>
    </div>
  );
}
