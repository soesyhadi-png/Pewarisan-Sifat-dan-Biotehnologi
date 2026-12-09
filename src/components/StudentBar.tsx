import React, { useState } from 'react';
import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { APP_CONFIG } from '../data/learningConfig';

interface StudentBarProps {
  studentName: string;
  studentAttendance: string;
  studentClass: string;
  updatedAt: string;
  isMusicPlaying: boolean;
  onUpdateName: (name: string) => void;
  onUpdateAttendance: (attendance: string) => void;
  onUpdateClass: (cls: string) => void;
  onToggleMusic: () => void;
  onReset: () => void;
}

export const StudentBar: React.FC<StudentBarProps> = ({
  studentName,
  studentAttendance,
  studentClass,
  updatedAt,
  isMusicPlaying,
  onUpdateName,
  onUpdateAttendance,
  onUpdateClass,
  onToggleMusic,
  onReset,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <section
      aria-label="Identitas Siswa"
      className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium">
          <span className="font-semibold text-slate-900">{APP_CONFIG.school}</span>
          <span aria-hidden="true">·</span>
          <span>{APP_CONFIG.subject}</span>
          <span aria-hidden="true">·</span>
          <span>{APP_CONFIG.topic}</span>
        </div>
        <div className="text-xs text-slate-500 font-medium tabular-nums">
          {updatedAt ? `Tersimpan otomatis · ${updatedAt}` : 'Tersimpan otomatis di perangkat ini'}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
        <div className="md:col-span-4">
          <label
            htmlFor="studentName"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Nama Lengkap
          </label>
          <input
            id="studentName"
            type="text"
            value={studentName}
            onChange={(e) => onUpdateName(e.target.value)}
            placeholder="Tulis nama lengkap"
            className="w-full px-3.5 py-2.5 min-h-[42px] bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white transition-colors"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="studentAttendance"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Nomor Presensi
          </label>
          <input
            id="studentAttendance"
            type="text"
            inputMode="numeric"
            value={studentAttendance}
            onChange={(e) => onUpdateAttendance(e.target.value)}
            placeholder="Contoh: 12"
            className="w-full px-3.5 py-2.5 min-h-[42px] bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono tabular-nums text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:bg-white transition-colors"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="studentClass"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Kelas
          </label>
          <input
            id="studentClass"
            type="text"
            value={studentClass}
            onChange={(e) => onUpdateClass(e.target.value)}
            placeholder="Contoh: 9A"
            className="w-full px-3.5 py-2.5 min-h-[42px] bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white transition-colors"
          />
        </div>

        <div className="md:col-span-4 flex flex-wrap items-center md:justify-end gap-2">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isMusicPlaying}
            className={`inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[42px] rounded-lg border text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isMusicPlaying
                ? 'bg-teal-50 border-teal-200 text-teal-800 hover:bg-teal-100'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isMusicPlaying ? (
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{isMusicPlaying ? 'Musik: Aktif' : 'Musik: Jeda'}</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[42px] rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Reset Isian</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2.5 min-h-[42px] rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Ya, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3.5 py-2.5 min-h-[42px] rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
