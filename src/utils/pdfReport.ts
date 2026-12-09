import { jsPDF } from 'jspdf';
import { APP_CONFIG } from '../data/learningConfig';
import { StudentState } from '../types/learning';

export function computeChallengeScore(answers: Record<string, string>): {
  correct: number;
  total: number;
} {
  let correct = 0;
  for (const item of APP_CONFIG.challenges) {
    if (answers[item.id] === item.correct) {
      correct += 1;
    }
  }
  return { correct, total: APP_CONFIG.challenges.length };
}

export function generateStudentPdf(state: StudentState): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const dateStr = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const score = computeChallengeScore(state.answers);

  let y = 18;
  const pageHeight = 280;
  const maxWidth = 180;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight) {
      doc.addPage();
      y = 18;
    }
  };

  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(`Laporan Aktivitas Siswa - ${APP_CONFIG.school}`, 14, y);
  y += 7;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`${APP_CONFIG.subject} | ${APP_CONFIG.topic} | ${dateStr}`, 14, y);
  y += 6;

  doc.text(
    `Nama: ${state.studentName.trim() || '-'} | No. Presensi: ${state.studentAttendance.trim() || '-'} | Kelas: ${state.studentClass.trim() || '-'} | Skor Penerapan: ${score.correct} / ${score.total}`,
    14,
    y
  );
  y += 5;

  doc.setDrawColor(203, 213, 225);
  doc.line(14, y, 194, y);
  y += 8;

  const simText = state.simResult
    ? `Persilangan ${state.simResult.parentA} x ${state.simResult.parentB} (sampel n = ${state.simResult.sampleSize} individu): Dominan ${state.simResult.domCount} (${state.simResult.domPct}%), Resesif ${state.simResult.recCount} (${state.simResult.recPct}%). Teori dominan: ${state.simResult.theoreticalDomPct}%.`
    : 'Belum menjalankan simulasi persilangan.';

  const answersSummary = APP_CONFIG.challenges
    .map((q, idx) => {
      const chosen = state.answers[q.id];
      const optLabel = q.options.find((o) => o.value === chosen)?.label || 'Belum dijawab';
      const status = chosen ? (chosen === q.correct ? 'Tepat' : 'Perlu tinjauan') : 'Kosong';
      return `${idx + 1}. [${status}] ${optLabel}`;
    })
    .join('\n');

  const sections: [string, string][] = [
    ['1. Prediksi Awal (Pemantik)', state.prediction.trim() || '-'],
    ['2. Hasil Eksplorasi Simulasi Genetika', simText],
    ['3. Catatan Eksplorasi Fermentasi Pangan Lokal', state.fermentationNote.trim() || '-'],
    ['4. Ringkasan Jawaban Penerapan', answersSummary],
    ['5. Refleksi Perubahan Dugaan', state.refChange.trim() || '-'],
    ['6. Refleksi Ketahanan Pangan Sehari-hari', state.refDaily.trim() || '-'],
  ];

  for (const [heading, body] of sections) {
    const lines = doc.splitTextToSize(body, maxWidth) as string[];
    ensureSpace(8 + lines.length * 5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text(heading, 14, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(lines, 14, y);
    y += lines.length * 5 + 6;
  }

  const safeName = state.studentName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const fileName = safeName
    ? `laporan-mpi-${safeName}.pdf`
    : 'laporan-pewarisan-bioteknologi.pdf';
  doc.save(fileName);
}
