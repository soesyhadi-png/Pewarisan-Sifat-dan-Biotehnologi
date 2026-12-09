import React from 'react';
import { APP_CONFIG } from '../data/learningConfig';
import { StageIndex } from '../types/learning';
import { DoctorAvatar, NutritionistAvatar } from './Illustrations';

interface MentorStripProps {
  currentStage: StageIndex;
}

export const MentorStrip: React.FC<MentorStripProps> = ({ currentStage }) => {
  const stageMeta = APP_CONFIG.stages[currentStage];

  return (
    <section
      aria-label="Pendamping Belajar"
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3.5">
        <DoctorAvatar />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
            <span className="font-bold text-teal-800 text-sm">
              {APP_CONFIG.mascots.doctorName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{APP_CONFIG.mascots.doctorRole}</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            {stageMeta.doctorHint}
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3.5">
        <NutritionistAvatar />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
            <span className="font-bold text-amber-800 text-sm">
              {APP_CONFIG.mascots.nutritionistName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{APP_CONFIG.mascots.nutritionistRole}</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            {stageMeta.nutritionistHint}
          </p>
        </div>
      </div>
    </section>
  );
};
