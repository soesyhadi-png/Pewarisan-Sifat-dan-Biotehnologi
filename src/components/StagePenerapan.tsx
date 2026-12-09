import React from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { APP_CONFIG } from '../data/learningConfig';
import { computeChallengeScore } from '../utils/pdfReport';

interface StagePenerapanProps {
  answers: Record<string, string>;
  onSelectAnswer: (questionId: string, value: string) => void;
  onPrevStage: () => void;
  onNextStage: () => void;
}

export const StagePenerapan: React.FC<StagePenerapanProps> = ({
  answers,
  onSelectAnswer,
  onPrevStage,
  onNextStage,
}) => {
  const score = computeChallengeScore(answers);
  const answeredCount = APP_CONFIG.challenges.filter((q) => Boolean(answers[q.id])).length;

  return (
    <section
      aria-labelledby="stage3-title"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-1">
            <span>Babak 04 dari 05</span>
            <span aria-hidden="true">·</span>
            <span>Penerapan Kasus Nyata</span>
          </div>
          <h1
            id="stage3-title"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
          >
            Penerapan: Kasus Genetika &amp; Pangan Lokal
          </h1>
        </div>

        <div className="text-right font-mono text-xs sm:text-sm text-slate-700 tabular-nums">
          <div>
            Terjawab: <strong>{answeredCount}</strong> / {score.total}
          </div>
          <div className="text-teal-800 font-semibold">
            Skor Tepat: {score.correct} / {score.total}
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {APP_CONFIG.challenges.map((q) => {
          const chosen = answers[q.id];
          const isCorrect = chosen === q.correct;

          return (
            <div
              key={q.id}
              className="border border-slate-200 rounded-xl p-5 bg-slate-50/60"
            >
              <p className="text-xs font-semibold text-slate-500 mb-1.5">
                {q.category}
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed mb-4">
                {q.prompt}
              </p>

              <div className="space-y-2.5">
                {q.options.map((opt, oIdx) => {
                  const inputId = `${q.id}_opt_${oIdx}`;
                  const checked = chosen === opt.value;
                  return (
                    <label
                      key={opt.value}
                      htmlFor={inputId}
                      className={`flex items-start gap-3 p-3.5 min-h-[44px] rounded-lg border text-sm transition-colors cursor-pointer ${
                        checked
                          ? 'bg-white border-teal-700 text-slate-900 font-medium'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        id={inputId}
                        name={q.id}
                        value={opt.value}
                        checked={checked}
                        onChange={() => onSelectAnswer(q.id, opt.value)}
                        className="mt-0.5 w-4 h-4 accent-teal-700 shrink-0 cursor-pointer"
                      />
                      <span className="leading-snug">{opt.label}</span>
                    </label>
                  );
                })}
              </div>

              {chosen && (
                <div
                  aria-live="polite"
                  className={`mt-4 p-4 rounded-lg border text-sm flex items-start gap-2.5 ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-red-50 border-red-200 text-red-950'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="w-4 h-4 text-red-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="leading-relaxed">
                    <strong className="block mb-0.5">
                      {isCorrect ? 'Penjelasan Tepat' : 'Mari Tinjau Kembali'}
                    </strong>
                    <span>{isCorrect ? q.explanationOk : q.explanationErr}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrevStage}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Kembali ke Penjelasan</span>
        </button>
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <span>Lanjut ke Refleksi</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
