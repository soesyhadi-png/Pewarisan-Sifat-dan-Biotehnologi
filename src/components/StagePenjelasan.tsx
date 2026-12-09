import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { APP_CONFIG } from '../data/learningConfig';
import { DnaHierarchySvg, DnaLayerKey } from './Illustrations';

interface StagePenjelasanProps {
  onPrevStage: () => void;
  onNextStage: () => void;
}

const LAYER_DETAILS: Record<
  DnaLayerKey,
  { title: string; scale: string; description: string }
> = {
  sel: {
    title: 'Sel Tubuh (Unit Kehidupan)',
    scale: 'Mikroskopis (~10–100 µm)',
    description:
      'Tubuh makhluk hidup tersusun atas jutaan sel. Di dalam setiap sel eukariotik terdapat pusat kendali yang disebut inti sel (nukleus).',
  },
  inti: {
    title: 'Inti Sel (Nukleus)',
    scale: 'Organel Pusat (~5–10 µm)',
    description:
      'Inti sel menyimpan materi genetik lengkap yang mengatur pertumbuhan, ciri fisik, dan aktivitas sel serta diwariskan saat pembelahan sel.',
  },
  kromosom: {
    title: 'Kromosom (Kemasan Materi Genetik)',
    scale: '46 Kromosom pada Manusia (23 Pasang)',
    description:
      'Kromosom adalah struktur benang padat di dalam inti sel yang membungkus molekul DNA. Setengah berasal dari ayah dan setengah dari ibu.',
  },
  dna: {
    title: 'Untai DNA (Deoxyribonucleic Acid)',
    scale: 'Heliks Ganda',
    description:
      'DNA berbentuk tangga berpilin (double helix) yang tersusun atas nukleotida dan membawa instruksi kimia pewarisan sifat.',
  },
  gen: {
    title: 'Gen & Alel (Satuan Pembawa Sifat)',
    scale: 'Segmen Fungsional DNA',
    description:
      'Gen adalah potongan DNA yang mengkode sifat tertentu (misal bentuk rambut). Variasi pasangan gen disebut alel (contoh: B dominan, b resesif).',
  },
};

export const StagePenjelasan: React.FC<StagePenjelasanProps> = ({
  onPrevStage,
  onNextStage,
}) => {
  const [activeConceptId, setActiveConceptId] = useState<string>(
    APP_CONFIG.concepts[0].id
  );
  const [activeLayer, setActiveLayer] = useState<DnaLayerKey>('gen');

  const activeConcept =
    APP_CONFIG.concepts.find((c) => c.id === activeConceptId) ??
    APP_CONFIG.concepts[0];

  const layerInfo = LAYER_DETAILS[activeLayer];

  return (
    <section
      aria-labelledby="stage2-title"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-1">
        <span>Babak 03 dari 05</span>
        <span aria-hidden="true">·</span>
        <span>Penjelasan Konsep &amp; Pelurusan Miskonsepsi</span>
      </div>
      <h1
        id="stage2-title"
        className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
      >
        Memahami Konsep Inti &amp; Miskonsepsi
      </h1>

      {/* Interactive Concept Selector Tabs */}
      <div
        role="tablist"
        aria-label="Pilih Topik Penjelasan"
        className="mt-5 flex flex-wrap gap-2 p-1 bg-slate-100 rounded-lg w-fit"
      >
        {APP_CONFIG.concepts.map((concept) => {
          const active = concept.id === activeConceptId;
          return (
            <button
              key={concept.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveConceptId(concept.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {concept.heading}
            </button>
          );
        })}
      </div>

      {/* Active Concept Content */}
      <div className="mt-6 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {activeConcept.heading}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed max-w-prose">
              {activeConcept.summary}
            </p>

            <ul className="space-y-2.5 pt-1">
              {activeConcept.keyPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-teal-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-teal-50/70 border border-teal-200 rounded-xl p-5">
            <p className="text-xs font-bold text-teal-800 mb-1.5">
              {activeConcept.misconceptionLabel}
            </p>
            <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
              {activeConcept.misconceptionText}
            </p>
          </div>
        </div>

        {/* Interactive Visual Explorer per Concept */}
        {activeConcept.id === 'dna' && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="text-xs font-semibold text-slate-700">
                Eksplorasi Skala Materi Genetik (Klik tiap tingkat untuk melihat peran)
              </p>
              <span className="font-mono text-xs text-slate-500">
                {layerInfo.scale}
              </span>
            </div>
            <DnaHierarchySvg
              activeLayer={activeLayer}
              onSelectLayer={setActiveLayer}
            />
            <div className="mt-3 p-3.5 bg-white border border-slate-200 rounded-lg">
              <p className="text-sm font-bold text-slate-900 mb-1">
                {layerInfo.title}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {layerInfo.description}
              </p>
            </div>
          </div>
        )}

        {activeConcept.id === 'mendel' && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
            <p className="text-xs font-semibold text-slate-700 mb-3">
              Ringkasan Hukum Mendel I dan II
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <p className="text-sm font-bold text-teal-800 mb-1">
                  Hukum I Mendel (Segregasi Bebas)
                </p>
                <p className="text-xs font-mono text-slate-500 mb-2">
                  Contoh: Induk Bb → Gamet B atau b
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Pada pembentukan sel kelamin (gamet), sepasang alel berpisah secara bebas sehingga tiap gamet hanya membawa satu alel dari setiap gen.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <p className="text-sm font-bold text-amber-800 mb-1">
                  Hukum II Mendel (Asortasi Bebas)
                </p>
                <p className="text-xs font-mono text-slate-500 mb-2">
                  Contoh: Persilangan Dihibrid (BbKk × BbKk)
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Alel dari sifat yang berbeda (misal bentuk biji dan warna biji) mengelompok secara bebas saat gamet terbentuk, menghasilkan variasi kombinasi baru.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeConcept.id === 'biotech' && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
            <p className="text-xs font-semibold text-slate-700 mb-3">
              Perbandingan Bioteknologi Konvensional vs. Modern
            </p>
            <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
                    <th className="py-2.5 px-4 font-semibold">Aspek</th>
                    <th className="py-2.5 px-4 font-semibold text-teal-900">
                      Bioteknologi Konvensional
                    </th>
                    <th className="py-2.5 px-4 font-semibold text-amber-900">
                      Bioteknologi Modern
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 px-4 font-semibold">Prinsip Utama</td>
                    <td className="py-2.5 px-4">Fermentasi oleh mikroorganisme utuh</td>
                    <td className="py-2.5 px-4">Rekayasa genetika / DNA rekombinan / kultur jaringan</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold">Peralatan</td>
                    <td className="py-2.5 px-4">Sederhana, bisa dilakukan di rumah/UMKM</td>
                    <td className="py-2.5 px-4">Steril &amp; laboratorium khusus</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold">Contoh Produk</td>
                    <td className="py-2.5 px-4">Tempe, tape singkong, yogurt, kecap</td>
                    <td className="py-2.5 px-4">Insulin rekombinan, tanaman tahan hama, kultur anggrek</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrevStage}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Kembali ke Eksplorasi</span>
        </button>
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <span>Lanjut ke Penerapan</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
