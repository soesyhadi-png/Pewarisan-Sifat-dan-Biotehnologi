import React from 'react';
import { Download } from 'lucide-react';
import { APP_CONFIG } from '../data/learningConfig';
import { StageIndex } from '../types/learning';

interface TopBarProps {
  currentStage: StageIndex;
  onSelectStage: (stage: StageIndex) => void;
  onDownloadPdf: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentStage,
  onSelectStage,
  onDownloadPdf,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectStage(0)}
          className="text-left font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer hover:text-teal-700 transition-colors"
        >
          Pewarisan Sifat &amp; Bioteknologi
        </button>

        {/* Zone 2: 5 Concise Single-Line Stage Links */}
        <nav
          aria-label="Babak Pembelajaran"
          className="hidden md:flex items-center gap-1 lg:gap-2 p-1 bg-slate-100 rounded-lg"
        >
          {APP_CONFIG.stages.map((stage) => {
            const active = currentStage === stage.index;
            return (
              <button
                key={stage.index}
                type="button"
                onClick={() => onSelectStage(stage.index)}
                aria-current={active ? 'step' : undefined}
                className={`px-3 py-1.5 text-xs lg:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-teal-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {stage.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Unduh PDF</span>
          </button>
        </div>
      </div>

      {/* Compact mobile stage selector bar (keeps total mobile sticky height compact) */}
      <nav
        aria-label="Navigasi Babak Mobile"
        className="flex md:hidden items-center gap-1 px-4 pb-2 overflow-x-auto"
      >
        {APP_CONFIG.stages.map((stage) => {
          const active = currentStage === stage.index;
          return (
            <button
              key={stage.index}
              type="button"
              onClick={() => onSelectStage(stage.index)}
              aria-current={active ? 'step' : undefined}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-teal-700 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {stage.shortLabel}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
