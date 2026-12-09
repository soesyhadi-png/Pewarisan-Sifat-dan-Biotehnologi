import React from 'react';
import { ArrowRight } from 'lucide-react';
import { APP_CONFIG } from '../data/learningConfig';

interface StagePemantikProps {
  prediction: string;
  onChangePrediction: (value: string) => void;
  onNextStage: () => void;
}

export const StagePemantik: React.FC<StagePemantikProps> = ({
  prediction,
  onChangePrediction,
  onNextStage,
}) => {
  return (
    <section
      aria-labelledby="stage0-title"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-2">
        <span>Babak 01 dari 05</span>
        <span aria-hidden="true">·</span>
        <span>Pemantik Fenomena</span>
      </div>

      <h1
        id="stage0-title"
        className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight max-w-3xl"
      >
        {APP_CONFIG.pemantik.title}
      </h1>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-base text-slate-700 leading-relaxed max-w-prose">
            {APP_CONFIG.pemantik.phenomenon}
          </p>

          <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-xl">
            <p className="text-xs font-semibold text-teal-800 mb-1.5">
              Pertanyaan Pemantik
            </p>
            <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
              {APP_CONFIG.pemantik.question}
            </p>
          </div>
        </div>

        {/* Visual Framing Diagram: Pewarisan Sifat & Pangan Lokal */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-semibold text-slate-600 mb-3">
            Dua Fokus Penyelidikan Hari Ini
          </p>
          <div className="space-y-3">
            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-sm font-bold text-teal-800">
                  A. Pewarisan Sifat
                </span>
                <span className="font-mono text-xs font-semibold text-slate-600">
                  BB · Bb · bb
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Menelusuri bagaimana kombinasi gen ayah dan ibu memunculkan kemiripan sekaligus variasi pada anak.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-sm font-bold text-amber-800">
                  B. Bioteknologi Pangan Lokal
                </span>
                <span className="font-mono text-xs font-semibold text-slate-600">
                  Fermentasi
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mengamati bagaimana kapang dan ragi mengubah kedelai atau singkong menjadi pangan bergizi dan tahan lama.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-200">
        <label
          htmlFor="prediksiInput"
          className="block text-sm font-semibold text-slate-900 mb-1.5"
        >
          Prediksi Awal Kamu
        </label>
        <p className="text-xs text-slate-500 mb-2.5">
          Tuliskan dugaan awalmu sebelum mencoba simulasi. Jawaban ini akan dibandingkan kembali di tahap Refleksi Akhir.
        </p>
        <textarea
          id="prediksiInput"
          rows={4}
          value={prediction}
          onChange={(e) => onChangePrediction(e.target.value)}
          placeholder="Contoh: Menurutku anak mewarisi sifat dari ayah dan ibu secara acak, sedangkan tempe dan tape berubah rasa karena bantuan mikroorganisme..."
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:bg-white transition-colors"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs sm:text-sm text-slate-500 font-medium">
          Langkah 1 dari 5 · Pemantik
        </span>
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <span>Lanjut ke Eksplorasi</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
