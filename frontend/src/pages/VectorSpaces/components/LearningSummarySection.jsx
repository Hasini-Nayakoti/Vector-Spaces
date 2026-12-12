import { useState } from 'react';
import { AlertCircle, CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from 'lucide-react';
import SectionCard from '../../../components/SectionCard';
import {
  COMMON_MISTAKES,
  IMPORTANT_FORMULAS,
  LEARNING_TAKEAWAYS,
  QUIZ_QUESTIONS,
} from '../vectorSpacesData';

export default function LearningSummarySection() {
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelect = (questionId, optionIndex) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  return (
    <SectionCard
      id="summary"
      title="E. Learning Summary & Knowledge Check"
      subtitle="Key takeaways, essential formulas, common pitfalls, and a quick self-check"
      badge={
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
          <ClipboardCheck className="h-3.5 w-3.5" /> Module Review
        </span>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Takeaways */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-300">
            Key Takeaways
          </h3>
          <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-slate-300">
            {LEARNING_TAKEAWAYS.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Formulas */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-violet-300">
            Important Formulas
          </h3>
          <div className="mt-3 space-y-2.5">
            {IMPORTANT_FORMULAS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-800/80 bg-slate-900/70 p-2.5"
              >
                <p className="text-[11px] font-medium text-slate-400">{item.label}</p>
                <p className="mt-0.5 font-mono text-xs text-slate-100">{item.formula}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Common Mistakes */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-300">
            Common Mistakes to Avoid
          </h3>
          <div className="mt-3 space-y-3">
            {COMMON_MISTAKES.map((item) => (
              <div
                key={item.mistake}
                className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs"
              >
                <p className="flex items-start gap-1.5 font-semibold text-amber-200">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{item.mistake}</span>
                </p>
                <p className="mt-1 text-slate-300 leading-relaxed">{item.correction}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Quiz */}
      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-semibold text-white">Knowledge Check Quiz</h3>
            <p className="text-xs text-slate-400">
              Select an answer for each question to receive immediate feedback.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-200">
              Score: {correctCount} / {QUIZ_QUESTIONS.length} ({answeredCount} answered)
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setSelectedAnswers({})}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            )}
          </div>
        </div>

        <div className="space-y-5">
          {QUIZ_QUESTIONS.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const hasAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div key={q.id} className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-4">
                <p className="text-sm font-medium text-slate-100">
                  {qIdx + 1}. {q.question}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isRightOption = optIdx === q.correctIndex;

                    let optionStyle =
                      'border-slate-700/80 bg-slate-950/70 text-slate-300 hover:border-slate-600';
                    if (hasAnswered) {
                      if (isRightOption) {
                        optionStyle = 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200';
                      } else if (isSelected) {
                        optionStyle = 'border-rose-500/50 bg-rose-500/15 text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${optionStyle}`}
                      >
                        <span>{opt}</span>
                        {hasAnswered && isRightOption && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        )}
                        {hasAnswered && isSelected && !isRightOption && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <p
                    className={`mt-3 rounded-lg px-3 py-2 text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-500/10 text-emerald-200'
                        : 'bg-rose-500/10 text-rose-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'Correct: ' : 'Not quite: '}</strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
}
