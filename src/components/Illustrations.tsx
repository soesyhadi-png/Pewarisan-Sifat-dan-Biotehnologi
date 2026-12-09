import React, { useState } from 'react';
import { Genotype } from '../types/learning';

const DOCTOR_AVATAR_SRC =
  '/assets/aistudio/Gemini_Generated_Image_ggunj6ggunj6ggun_fffe3756.jfif';

export const DoctorAvatar: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg
        viewBox="0 0 48 48"
        className="w-12 h-12 shrink-0 rounded-xl"
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="12" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1.5" />
        <path
          d="M17 12c0 6 14 6 14 12s-14 6-14 12"
          fill="none"
          stroke="#0F766E"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M31 12c0 6-14 6-14 12s14 6 14 12"
          fill="none"
          stroke="#0D9488"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <div className="w-12 h-12 shrink-0 rounded-xl overflow-hidden border border-teal-200 bg-teal-50">
      <img
        src={DOCTOR_AVATAR_SRC}
        alt="Ikon Dokter Genetika"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
};

export const NutritionistAvatar: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    className="w-12 h-12 shrink-0"
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="12" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.5" />
    <path
      d="M12 24h24a12 12 0 0 1-24 0Z"
      fill="#FEF3C7"
      stroke="#D97706"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M18 20c0-4 3-7 6-8 0 4-2 7-6 8Z"
      fill="#0F766E"
    />
    <path
      d="M25 20c0-3 2.5-5.5 5.5-6.5 0 3.5-2 5.5-5.5 6.5Z"
      fill="#14B8A6"
    />
    <line x1="18" y1="39" x2="30" y2="39" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

interface AlleleFlowSvgProps {
  parentA: Genotype;
  parentB: Genotype;
  domCount: number | null;
  recCount: number | null;
}

export const AlleleFlowSvg: React.FC<AlleleFlowSvgProps> = ({
  parentA,
  parentB,
  domCount,
  recCount,
}) => {
  const gametesA = `${parentA[0]} / ${parentA[1]}`;
  const gametesB = `${parentB[0]} / ${parentB[1]}`;
  const outcomeLabel =
    domCount !== null && recCount !== null
      ? `${domCount} Dom · ${recCount} Res`
      : 'Menunggu uji';

  return (
    <svg
      viewBox="0 0 640 104"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram alur segregasi gamet dan pembuahan acak"
    >
      <defs>
        <marker
          id="flowArrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E" />
        </marker>
      </defs>

      {/* Node 1: Induk */}
      <rect x="8" y="14" width="132" height="76" rx="10" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.6" />
      <text x="74" y="38" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
        1. Genotipe Induk
      </text>
      <text x="74" y="64" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#0F172A">
        {parentA} × {parentB}
      </text>

      <line x1="146" y1="52" x2="174" y2="52" stroke="#0F766E" strokeWidth="2" markerEnd="url(#flowArrow)" />

      {/* Node 2: Segregasi Gamet */}
      <rect x="182" y="14" width="142" height="76" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
      <text x="253" y="38" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
        2. Segregasi Gamet
      </text>
      <text x="253" y="64" textAnchor="middle" fontSize="14" fontWeight="600" fontFamily="IBM Plex Mono, monospace" fill="#0F766E">
        ({gametesA}) &amp; ({gametesB})
      </text>

      <line x1="330" y1="52" x2="358" y2="52" stroke="#0F766E" strokeWidth="2" markerEnd="url(#flowArrow)" />

      {/* Node 3: Pembuahan Acak */}
      <rect x="366" y="14" width="124" height="76" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
      <text x="428" y="38" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400E">
        3. Pembuahan Acak
      </text>
      <text x="428" y="64" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A">
        Peluang Zigot F1
      </text>

      <line x1="496" y1="52" x2="522" y2="52" stroke="#0F766E" strokeWidth="2" markerEnd="url(#flowArrow)" />

      {/* Node 4: Hasil Fenotipe */}
      <rect x="530" y="14" width="102" height="76" rx="10" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.6" />
      <text x="581" y="38" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
        4. Fenotipe F1
      </text>
      <text x="581" y="64" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#0F172A">
        {outcomeLabel}
      </text>
    </svg>
  );
};

export type DnaLayerKey = 'sel' | 'inti' | 'kromosom' | 'dna' | 'gen';

interface DnaHierarchySvgProps {
  activeLayer: DnaLayerKey;
  onSelectLayer: (layer: DnaLayerKey) => void;
}

export const DnaHierarchySvg: React.FC<DnaHierarchySvgProps> = ({
  activeLayer,
  onSelectLayer,
}) => {
  const layers: { key: DnaLayerKey; label: string; x: number; w: number; color: string }[] = [
    { key: 'sel', label: 'Sel', x: 12, w: 96, color: '#0F766E' },
    { key: 'inti', label: 'Inti Sel', x: 132, w: 102, color: '#0D9488' },
    { key: 'kromosom', label: 'Kromosom', x: 258, w: 116, color: '#0284C7' },
    { key: 'dna', label: 'Untai DNA', x: 398, w: 112, color: '#D97706' },
    { key: 'gen', label: 'Gen & Alel', x: 534, w: 104, color: '#0F172A' },
  ];

  return (
    <svg
      viewBox="0 0 650 96"
      className="w-full h-auto"
      role="img"
      aria-label="Hierarki materi genetik dari sel hingga gen"
    >
      {layers.map((item, idx) => {
        const isSelected = activeLayer === item.key;
        const centerX = item.x + item.w / 2;
        return (
          <g
            key={item.key}
            onClick={() => onSelectLayer(item.key)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Pilih tingkat ${item.label}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectLayer(item.key);
              }
            }}
          >
            {idx < layers.length - 1 && (
              <line
                x1={item.x + item.w}
                y1={48}
                x2={layers[idx + 1].x}
                y2={48}
                stroke="#CBD5E1"
                strokeWidth="2"
              />
            )}
            <rect
              x={item.x}
              y={18}
              width={item.w}
              height={60}
              rx={10}
              fill={isSelected ? item.color : '#FFFFFF'}
              stroke={isSelected ? item.color : '#CBD5E1'}
              strokeWidth={isSelected ? '2' : '1.5'}
            />
            <text
              x={centerX}
              y={43}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill={isSelected ? '#E2E8F0' : '#64748B'}
            >
              Tingkat 0{idx + 1}
            </text>
            <text
              x={centerX}
              y={63}
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill={isSelected ? '#FFFFFF' : '#0F172A'}
            >
              {item.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
