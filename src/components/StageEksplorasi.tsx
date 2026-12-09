import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Play,
  XCircle,
} from 'lucide-react';
import { APP_CONFIG } from '../data/learningConfig';
import {
  FermentationState,
  Genotype,
  MicrobeId,
  OffspringIndividual,
  SampleSize,
  SimulationResult,
  SubstrateId,
} from '../types/learning';
import { AlleleFlowSvg } from './Illustrations';

interface StageEksplorasiProps {
  simResult: SimulationResult | null;
  fermentationNote: string;
  onSaveSimulation: (result: SimulationResult) => void;
  onChangeFermentationNote: (note: string) => void;
  onPrevStage: () => void;
  onNextStage: () => void;
}

type ExploreTab = 'genetics' | 'biotech';

function pickAllele(genotype: Genotype): 'B' | 'b' {
  const idx = Math.floor(Math.random() * 2);
  return genotype[idx] as 'B' | 'b';
}

function normalizeGenotype(a1: 'B' | 'b', a2: 'B' | 'b'): Genotype {
  if (a1 === 'B' && a2 === 'B') return 'BB';
  if (a1 === 'b' && a2 === 'b') return 'bb';
  return 'Bb';
}

function buildPunnettCells(pA: Genotype, pB: Genotype) {
  const gametesA = [pA[0] as 'B' | 'b', pA[1] as 'B' | 'b'];
  const gametesB = [pB[0] as 'B' | 'b', pB[1] as 'B' | 'b'];
  const cells: Genotype[][] = gametesA.map((ga) =>
    gametesB.map((gb) => normalizeGenotype(ga, gb))
  );
  const flat = cells.flat();
  const domTheory = flat.filter((g) => g !== 'bb').length;
  return {
    gametesA,
    gametesB,
    cells,
    theoreticalDomPct: Math.round((domTheory / 4) * 100),
    theoreticalRecPct: Math.round(((4 - domTheory) / 4) * 100),
  };
}

export const StageEksplorasi: React.FC<StageEksplorasiProps> = ({
  simResult,
  fermentationNote,
  onSaveSimulation,
  onChangeFermentationNote,
  onPrevStage,
  onNextStage,
}) => {
  const [activeTab, setActiveTab] = useState<ExploreTab>('genetics');

  // Genetics simulation controls
  const [parentA, setParentA] = useState<Genotype>(simResult?.parentA ?? 'Bb');
  const [parentB, setParentB] = useState<Genotype>(simResult?.parentB ?? 'Bb');
  const [sampleSize, setSampleSize] = useState<SampleSize>(simResult?.sampleSize ?? 40);
  const [traitId, setTraitId] = useState<string>(
    simResult?.traitId ?? APP_CONFIG.traits[0].id
  );

  // Biotech fermentation lab controls
  const [ferment, setFerment] = useState<FermentationState>({
    substrate: 'kedelai',
    microbe: 'rhizopus',
    temperature: 31,
    hygienic: true,
  });

  const punnett = useMemo(
    () => buildPunnettCells(parentA, parentB),
    [parentA, parentB]
  );

  const selectedTrait = useMemo(
    () => APP_CONFIG.traits.find((t) => t.id === traitId) ?? APP_CONFIG.traits[0],
    [traitId]
  );

  const handleRunSimulation = () => {
    const individuals: OffspringIndividual[] = [];
    let domCount = 0;
    let recCount = 0;
    let bbHomCount = 0;
    let bbHetCount = 0;
    let bbRecCount = 0;

    for (let i = 0; i < sampleSize; i += 1) {
      const g = normalizeGenotype(pickAllele(parentA), pickAllele(parentB));
      const isDominant = g !== 'bb';
      if (isDominant) domCount += 1;
      else recCount += 1;

      if (g === 'BB') bbHomCount += 1;
      else if (g === 'Bb') bbHetCount += 1;
      else bbRecCount += 1;

      individuals.push({ id: i + 1, genotype: g, isDominant });
    }

    const result: SimulationResult = {
      parentA,
      parentB,
      sampleSize,
      traitId,
      domCount,
      recCount,
      bbHomCount,
      bbHetCount,
      bbRecCount,
      domPct: Math.round((domCount / sampleSize) * 100),
      recPct: Math.round((recCount / sampleSize) * 100),
      theoreticalDomPct: punnett.theoreticalDomPct,
      theoreticalRecPct: punnett.theoreticalRecPct,
      individuals,
    };

    onSaveSimulation(result);
  };

  // Fermentation evaluation
  const substrateInfo = useMemo(
    () =>
      APP_CONFIG.substrates.find((s) => s.id === ferment.substrate) ??
      APP_CONFIG.substrates[0],
    [ferment.substrate]
  );

  const microbeInfo = useMemo(
    () =>
      APP_CONFIG.microbes.find((m) => m.id === ferment.microbe) ??
      APP_CONFIG.microbes[0],
    [ferment.microbe]
  );

  const fermentOutcome = useMemo(() => {
    if (!ferment.hygienic) {
      return {
        status: 'danger' as const,
        label: '✕ Berisiko Kontaminasi',
        summary:
          'Alat atau bahan kurang higienis memicu pertumbuhan bakteri pembusuk/patogen sehingga produk tidak aman dikonsumsi.',
        progress: 25,
      };
    }
    if (ferment.microbe === 'none') {
      return {
        status: 'danger' as const,
        label: '✕ Tidak Terjadi Fermentasi',
        summary:
          'Tanpa mikroorganisme inokulum yang tepat, bahan pangan hanya mengalami pelunakan biasa atau cepat basi.',
        progress: 10,
      };
    }
    if (ferment.microbe !== substrateInfo.idealMicrobe) {
      return {
        status: 'warning' as const,
        label: '▲ Mikroorganisme Kurang Sesuai',
        summary: `${microbeInfo.name} bukan pasangan utama untuk ${substrateInfo.name}. Perubahan tekstur dan cita rasa tidak terbentuk optimal.`,
        progress: 45,
      };
    }
    if (
      ferment.temperature < substrateInfo.idealTempMin ||
      ferment.temperature > substrateInfo.idealTempMax
    ) {
      const tooCold = ferment.temperature < substrateInfo.idealTempMin;
      return {
        status: 'warning' as const,
        label: tooCold ? '▲ Suhu Terlalu Rendah' : '▲ Suhu Terlalu Tinggi',
        summary: tooCold
          ? `Pada ${ferment.temperature}°C, aktivitas enzim mikroba berjalan sangat lambat. Rentang ideal ${substrateInfo.product} adalah ${substrateInfo.idealTempMin}–${substrateInfo.idealTempMax}°C.`
          : `Pada ${ferment.temperature}°C, mikroba mengalami stres panas atau mati. Turunkan suhu ke ${substrateInfo.idealTempMin}–${substrateInfo.idealTempMax}°C.`,
        progress: 55,
      };
    }
    return {
      status: 'optimal' as const,
      label: '✓ Fermentasi Optimal & Aman',
      summary: `${substrateInfo.product} berhasil terbentuk dengan baik. ${substrateInfo.nutritionGain}`,
      progress: 96,
    };
  }, [ferment, substrateInfo, microbeInfo]);

  const activeSim =
    simResult &&
    simResult.parentA === parentA &&
    simResult.parentB === parentB &&
    simResult.sampleSize === sampleSize
      ? simResult
      : null;

  return (
    <section
      aria-labelledby="stage1-title"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-1">
            <span>Babak 02 dari 05</span>
            <span aria-hidden="true">·</span>
            <span>Eksplorasi &amp; Simulasi Interaktif</span>
          </div>
          <h1
            id="stage1-title"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
          >
            Laboratorium Virtual Genetika &amp; Bioteknologi
          </h1>
        </div>

        {/* Interactive mode tabs */}
        <div
          role="tablist"
          aria-label="Pilih Simulasi Eksplorasi"
          className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'genetics'}
            onClick={() => setActiveTab('genetics')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'genetics'
                ? 'bg-white text-teal-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Simulasi Persilangan
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'biotech'}
            onClick={() => setActiveTab('biotech')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'biotech'
                ? 'bg-white text-amber-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Lab Fermentasi Lokal
          </button>
        </div>
      </div>

      {activeTab === 'genetics' ? (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Top Zone: Interactive Stage (7/12) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-semibold text-amber-800">
                  Data Simulasi (Peluang Acak) · {selectedTrait.label}
                </span>
                <span className="font-mono text-xs text-slate-600 tabular-nums">
                  Peluang teori: {punnett.theoreticalDomPct}% Dom / {punnett.theoreticalRecPct}% Res
                </span>
              </div>

              {/* Allele Flow Diagram */}
              <div className="bg-white border border-slate-200 rounded-lg p-3 mb-4">
                <AlleleFlowSvg
                  parentA={parentA}
                  parentB={parentB}
                  domCount={activeSim ? activeSim.domCount : null}
                  recCount={activeSim ? activeSim.recCount : null}
                />
              </div>

              {/* Punnett Square + Live Distribution Bars */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                {/* 2x2 Punnett Square */}
                <div className="md:col-span-5 bg-white border border-slate-200 rounded-lg p-3.5">
                  <p className="text-xs font-semibold text-slate-700 mb-2.5">
                    Papan Catur Punnett (Teoretis)
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-sm">
                    <div className="p-2 text-xs font-sans font-semibold text-slate-500 flex items-center justify-center">
                      {parentA} \ {parentB}
                    </div>
                    {punnett.gametesB.map((gb, idx) => (
                      <div
                        key={`gb-${idx}`}
                        className="p-2 rounded-md bg-slate-100 font-bold text-slate-800"
                      >
                        {gb}
                      </div>
                    ))}
                    {punnett.gametesA.map((ga, rIdx) => (
                      <React.Fragment key={`row-${rIdx}`}>
                        <div className="p-2 rounded-md bg-slate-100 font-bold text-slate-800 flex items-center justify-center">
                          {ga}
                        </div>
                        {punnett.cells[rIdx].map((cell, cIdx) => {
                          const isDom = cell !== 'bb';
                          return (
                            <div
                              key={`cell-${rIdx}-${cIdx}`}
                              className={`p-2 rounded-md border font-bold ${
                                isDom
                                  ? 'bg-teal-50 border-teal-200 text-teal-900'
                                  : 'bg-amber-50 border-amber-200 text-amber-900'
                              }`}
                            >
                              {cell}
                            </div>
                          );
                        })}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-600">
                    <span>▲ Dominan (BB / Bb)</span>
                    <span>○ Resesif (bb)</span>
                  </div>
                </div>

                {/* Output Summary & Bars */}
                <div
                  aria-live="polite"
                  className="md:col-span-7 bg-white border border-slate-200 rounded-lg p-3.5 flex flex-col justify-between"
                >
                  {activeSim ? (
                    <>
                      <div>
                        <p className="text-xs font-semibold text-slate-500 mb-1">
                          Hasil Simulasi ({activeSim.sampleSize} individu)
                        </p>
                        <p className="text-sm text-slate-800 leading-snug mb-3">
                          Persilangan{' '}
                          <span className="font-mono font-bold">
                            {activeSim.parentA} × {activeSim.parentB}
                          </span>{' '}
                          menghasilkan{' '}
                          <strong className="tabular-nums text-teal-800">
                            {activeSim.domCount} dominan ({activeSim.domPct}%)
                          </strong>{' '}
                          dan{' '}
                          <strong className="tabular-nums text-amber-800">
                            {activeSim.recCount} resesif ({activeSim.recPct}%)
                          </strong>
                          .
                        </p>

                        <div className="space-y-3">
                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold mb-1">
                              <span className="text-teal-900">
                                ▲ {selectedTrait.dominantTrait}
                              </span>
                              <span className="font-mono tabular-nums text-slate-700">
                                {activeSim.domCount} ind. ({activeSim.domPct}%)
                              </span>
                            </div>
                            <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-teal-700 transition-all duration-200"
                                style={{ width: `${activeSim.domPct}%` }}
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold mb-1">
                              <span className="text-amber-900">
                                ○ {selectedTrait.recessiveTrait}
                              </span>
                              <span className="font-mono tabular-nums text-slate-700">
                                {activeSim.recCount} ind. ({activeSim.recPct}%)
                              </span>
                            </div>
                            <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-amber-600 transition-all duration-200"
                                style={{ width: `${activeSim.recPct}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-3 text-xs font-mono text-slate-600 tabular-nums">
                        <span>BB: {activeSim.bbHomCount}</span>
                        <span aria-hidden="true">·</span>
                        <span>Bb: {activeSim.bbHetCount}</span>
                        <span aria-hidden="true">·</span>
                        <span>bb: {activeSim.bbRecCount}</span>
                      </div>
                    </>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center py-6 px-2">
                      <p className="text-sm font-semibold text-slate-800 mb-1">
                        Belum ada data uji untuk konfigurasi ini
                      </p>
                      <p className="text-xs text-slate-500 max-w-xs">
                        Tekan tombol &ldquo;Jalankan Simulasi Persilangan&rdquo; di panel kanan untuk mengamati hasil keturunan acak.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Individual Sample Population Grid */}
              {activeSim && (
                <div className="mt-4 bg-white border border-slate-200 rounded-lg p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-semibold text-slate-700">
                      Sampel Individu F1 yang Terbentuk (n = {activeSim.sampleSize})
                    </span>
                    <span className="text-xs text-slate-500">
                      Hijau-biru = dominan · Kuning-oranye = resesif
                    </span>
                  </div>
                  <div
                    className={`grid gap-1.5 ${
                      activeSim.sampleSize === 10
                        ? 'grid-cols-5 sm:grid-cols-10'
                        : 'grid-cols-5 sm:grid-cols-10'
                    }`}
                  >
                    {activeSim.individuals.map((ind) => (
                      <div
                        key={ind.id}
                        title={`Individu #${ind.id}: ${ind.genotype}`}
                        className={`rounded text-center font-mono font-semibold border tabular-nums ${
                          activeSim.sampleSize === 100
                            ? 'py-1 text-[10px]'
                            : 'py-1.5 text-xs'
                        } ${
                          ind.isDominant
                            ? 'bg-teal-50 border-teal-200 text-teal-900'
                            : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}
                      >
                        {ind.genotype}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right / Bottom Zone: Control Deck (5/12) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Pengaturan Persilangan
            </h2>

            <div>
              <label
                htmlFor="traitContext"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Contoh Sifat yang Diamati
              </label>
              <select
                id="traitContext"
                value={traitId}
                onChange={(e) => setTraitId(e.target.value)}
                className="w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
              >
                {APP_CONFIG.traits.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <div>
                <label
                  htmlFor="parentA"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Induk 1 (Genotipe)
                </label>
                <select
                  id="parentA"
                  value={parentA}
                  onChange={(e) => setParentA(e.target.value as Genotype)}
                  className="w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
                >
                  <option value="Bb">Bb (Heterozigot - ciri dominan)</option>
                  <option value="BB">BB (Homozigot dominan)</option>
                  <option value="bb">bb (Homozigot resesif)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="parentB"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Induk 2 (Genotipe)
                </label>
                <select
                  id="parentB"
                  value={parentB}
                  onChange={(e) => setParentB(e.target.value as Genotype)}
                  className="w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
                >
                  <option value="Bb">Bb (Heterozigot - ciri dominan)</option>
                  <option value="BB">BB (Homozigot dominan)</option>
                  <option value="bb">bb (Homozigot resesif)</option>
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                Jumlah Sampel Uji (n)
              </span>
              <div className="grid grid-cols-3 gap-2">
                {([10, 40, 100] as SampleSize[]).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSampleSize(size)}
                    className={`py-2 px-3 min-h-[40px] rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                      sampleSize === size
                        ? 'bg-teal-700 border-teal-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {size} ind.
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleRunSimulation}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Jalankan Simulasi Persilangan</span>
            </button>

            <div className="p-3.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-900 block mb-1">
                Panduan Pengamatan:
              </strong>
              Pilih <span className="font-mono font-semibold">Bb × Bb</span> lalu jalankan uji berulang kali pada <strong>10 individu</strong> dan bandingkan dengan <strong>100 individu</strong>. Amati mana yang lebih mendekati rasio teoretis 75% : 25%.
            </div>
          </div>
        </div>
      ) : (
        /* TAB 2: LAB FERMENTASI PANGAN LOKAL */
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Biotech Stage */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-amber-800">
                Lab Fermentasi Pangan Lokal · Bioteknologi Konvensional
              </span>
              <span className="font-mono text-xs text-slate-600 tabular-nums">
                Target: {substrateInfo.product}
              </span>
            </div>

            {/* Process Outcome Card */}
            <div
              aria-live="polite"
              className={`p-4 rounded-xl border ${
                fermentOutcome.status === 'optimal'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : fermentOutcome.status === 'warning'
                  ? 'bg-amber-50 border-amber-200 text-amber-950'
                  : 'bg-red-50 border-red-200 text-red-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm mb-1.5">
                {fermentOutcome.status === 'optimal' && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                )}
                {fermentOutcome.status === 'warning' && (
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                )}
                {fermentOutcome.status === 'danger' && (
                  <XCircle className="w-4 h-4 text-red-700 shrink-0" aria-hidden="true" />
                )}
                <span>{fermentOutcome.label}</span>
              </div>
              <p className="text-sm leading-relaxed">{fermentOutcome.summary}</p>
            </div>

            {/* Live Process Metrics */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <FlaskConical className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  <span>Efektivitas Fermentasi</span>
                </span>
                <span className="font-mono tabular-nums">{fermentOutcome.progress}%</span>
              </div>
              <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-200 ${
                    fermentOutcome.status === 'optimal'
                      ? 'bg-emerald-600'
                      : fermentOutcome.status === 'warning'
                      ? 'bg-amber-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${fermentOutcome.progress}%` }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-500 block">Bahan Baku</span>
                  <span className="font-semibold text-slate-900">{substrateInfo.name}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Suhu Inkubasi</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {ferment.temperature}°C (ideal {substrateInfo.idealTempMin}–{substrateInfo.idealTempMax}°C)
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Kebersihan Alat</span>
                  <span className="font-semibold text-slate-900">
                    {ferment.hygienic ? '✓ Higienis' : '✕ Kurang Higienis'}
                  </span>
                </div>
              </div>
            </div>

            {/* Observation Note */}
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <label
                htmlFor="fermentationNote"
                className="block text-xs font-semibold text-slate-800 mb-1.5"
              >
                Catatan Hasil Uji Fermentasi (Opsional, ikut tercetak di PDF)
              </label>
              <textarea
                id="fermentationNote"
                rows={2}
                value={fermentationNote}
                onChange={(e) => onChangeFermentationNote(e.target.value)}
                placeholder="Catat syarat suhu, jenis mikroba, dan kebersihan agar fermentasi berhasil..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white"
              />
            </div>
          </div>

          {/* Biotech Control Deck */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Variabel Fermentasi
            </h2>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                1. Bahan Pangan Lokal
              </span>
              <div className="grid grid-cols-3 gap-2">
                {APP_CONFIG.substrates.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() =>
                      setFerment((prev) => ({
                        ...prev,
                        substrate: s.id as SubstrateId,
                      }))
                    }
                    className={`py-2 px-2.5 min-h-[40px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      ferment.substrate === s.id
                        ? 'bg-amber-600 border-amber-600 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {s.product.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="microbeSelect"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                2. Mikroorganisme Inokulum
              </label>
              <select
                id="microbeSelect"
                value={ferment.microbe}
                onChange={(e) =>
                  setFerment((prev) => ({
                    ...prev,
                    microbe: e.target.value as MicrobeId,
                  }))
                }
                className="w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
              >
                {APP_CONFIG.microbes.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-500 mt-1.5">{microbeInfo.role}</p>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <label htmlFor="tempRange">3. Suhu Inkubasi</label>
                <span className="font-mono tabular-nums text-slate-900">
                  {ferment.temperature}°C
                </span>
              </div>
              <input
                id="tempRange"
                type="range"
                min={15}
                max={60}
                step={1}
                value={ferment.temperature}
                onChange={(e) =>
                  setFerment((prev) => ({
                    ...prev,
                    temperature: Number(e.target.value),
                  }))
                }
                className="w-full accent-teal-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1">
                <span>15°C</span>
                <span>30°C</span>
                <span>45°C</span>
                <span>60°C</span>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                4. Pengendalian Kebersihan (Higiene)
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFerment((prev) => ({ ...prev, hygienic: true }))}
                  className={`py-2 px-3 min-h-[40px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    ferment.hygienic
                      ? 'bg-teal-700 border-teal-700 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Higienis &amp; Tertutup
                </button>
                <button
                  type="button"
                  onClick={() => setFerment((prev) => ({ ...prev, hygienic: false }))}
                  className={`py-2 px-3 min-h-[40px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    !ferment.hygienic
                      ? 'bg-red-600 border-red-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Kurang Higienis
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrevStage}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Kembali ke Pemantik</span>
        </button>
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <span>Lanjut ke Penjelasan</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
