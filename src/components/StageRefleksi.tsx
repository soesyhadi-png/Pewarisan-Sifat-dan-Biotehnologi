import React from 'react';
import { ArrowLeft, CheckCircle2, Circle, Download, Home } from 'lucide-react';
import { StudentState } from '../types/learning';
import { computeChallengeScore } from '../utils/pdfReport';

interface StageRefleksiProps {
  state: StudentState;
  pdfMessage: string;
  onChangeRefChange: (value: string) => void;
  onChangeRefDaily: (value: string) => void;
  onPrevStage: () => void;
  onBackToStart: () => void;
  onDownloadPdf: () => void;
}

export const StageRefleksi: React.FC<StageRefleksiProps> = ({
  state,
  pdfMessage,
  onChangeRefChange,
  onChangeRefDaily,
  onPrevStage,
  onBackToStart,
  onDownloadPdf,
}) => {
  const score = computeChallengeScore(state.answers);

  const checklist = [
    {
      label: 'Identitas siswa (Nama, No. Presensi, Kelas)',
      done: Boolean(
        state.studentName.trim() &&
          state.studentAttendance.trim() &&
          state.studentClass.trim()
      ),
    },
    {
      label: 'Prediksi awal (Babak Pemantik)',
      done: Boolean(state.prediction.trim()),
    },
    {
      label: 'Uji simulasi persilangan (Babak Eksplorasi)',
      done: Boolean(state.simResult),
    },
    {
      label: 'Tantangan penerapan dijawab',
      done: Object.keys(state.answers).length >= score.total,
    },
    {
      label: 'Refleksi akhir lengkap',
      done: Boolean(state.refChange.trim() && state.refDaily.trim()),
    },
  ];

  const allMissionsCompleted = checklist.every((item) => item.done);

  return (
    <section
      aria-labelledby="stage4-title"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-1">
        <span>Babak 05 dari 05</span>
        <span aria-hidden="true">·</span>
        <span>Refleksi &amp; Ekspor Laporan</span>
      </div>
      <h1
        id="stage4-title"
        className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
      >
        Refleksi Akhir Pembelajaran
      </h1>

      {/* Comparison Recap: Initial Prediction + Last Simulation */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <p className="text-xs font-semibold text-slate-500 mb-1.5">
            Prediksi Awalmu (Babak 1)
          </p>
          <p className="text-sm text-slate-800 leading-relaxed">
            {state.prediction.trim() ? state.prediction : '(Belum diisi di Babak Pemantik)'}
          </p>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <p className="text-xs font-semibold text-slate-500 mb-1.5">
            Ringkasan Eksplorasi &amp; Penerapan
          </p>
          {state.simResult ? (
            <p className="text-sm text-slate-800 leading-relaxed tabular-nums">
              Simulasi terakhir:{' '}
              <span className="font-mono font-semibold">
                {state.simResult.parentA} × {state.simResult.parentB}
              </span>{' '}
              (n={state.simResult.sampleSize}) menghasilkan{' '}
              <strong>{state.simResult.domCount}</strong> dominan ({state.simResult.domPct}%) dan{' '}
              <strong>{state.simResult.recCount}</strong> resesif ({state.simResult.recPct}%).
              Skor Penerapan: <strong>{score.correct}/{score.total}</strong>.
            </p>
          ) : (
            <p className="text-sm text-slate-600">
              Belum ada hasil simulasi tersimpan. Skor Penerapan:{' '}
              <strong className="tabular-nums">
                {score.correct}/{score.total}
              </strong>
              .
            </p>
          )}
        </div>
      </div>

      {/* Reflection Questions */}
      <div className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="refChange"
            className="block text-sm font-semibold text-slate-900 mb-1.5"
          >
            1. Apakah dugaan awalmu berubah setelah melakukan simulasi dan membaca penjelasan? Mengapa?
          </label>
          <textarea
            id="refChange"
            rows={3}
            value={state.refChange}
            onChange={(e) => onChangeRefChange(e.target.value)}
            placeholder="Bandingkan prediksi awalmu dengan hasil pengamatan di simulasi..."
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="refDaily"
            className="block text-sm font-semibold text-slate-900 mb-1.5"
          >
            2. Bagaimana pewarisan sifat atau bioteknologi konvensional membantu ketahanan pangan di lingkungan sekitar kita?
          </label>
          <textarea
            id="refDaily"
            rows={3}
            value={state.refDaily}
            onChange={(e) => onChangeRefDaily(e.target.value)}
            placeholder="Hubungkan dengan pangan lokal seperti tempe, tape, atau pemuliaan tanaman unggul..."
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Readiness Checklist */}
      <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
        <p className="text-xs font-semibold text-slate-700 mb-2.5">
          Kelengkapan Misi Belajar
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {checklist.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 text-xs text-slate-700"
            >
              {item.done ? (
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Circle
                  className="w-4 h-4 text-slate-400 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span className={item.done ? 'font-semibold text-slate-900' : ''}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Completion Banner & Kembali ke Awal */}
      {allMissionsCompleted && (
        <div
          aria-live="polite"
          className="mt-5 p-5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Selamat! Semua misi pembelajaran telah selesai.
              </p>
              <p className="text-xs sm:text-sm text-emerald-900 mt-0.5">
                Kamu bisa mengunduh laporan PDF atau kembali ke babak awal untuk meninjau ulang materi.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToStart}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kembali ke Awal</span>
          </button>
        </div>
      )}

      {pdfMessage && (
        <div
          aria-live="polite"
          className="mt-4 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 font-medium flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>{pdfMessage}</span>
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrevStage}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Kembali ke Penerapan</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          {!allMissionsCompleted && (
            <button
              type="button"
              onClick={onBackToStart}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Kembali ke Awal</span>
            </button>
          )}
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Unduh Laporan PDF</span>
          </button>
        </div>
      </div>
    </section>
  );
};
