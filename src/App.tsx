/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { MentorStrip } from './components/MentorStrip';
import { StageEksplorasi } from './components/StageEksplorasi';
import { StagePemantik } from './components/StagePemantik';
import { StagePenerapan } from './components/StagePenerapan';
import { StagePenjelasan } from './components/StagePenjelasan';
import { StageRefleksi } from './components/StageRefleksi';
import { StudentBar } from './components/StudentBar';
import { TopBar } from './components/TopBar';
import { APP_CONFIG } from './data/learningConfig';
import { SimulationResult, StageIndex, StudentState } from './types/learning';
import { generateStudentPdf } from './utils/pdfReport';

const BACKGROUND_MUSIC_SRC =
  '/assets/aistudio/Queen_-_We_Are_The_Champions__Karaoke_Version__bbfe767e.mp3';

const DEFAULT_STATE: StudentState = {
  stage: 0,
  studentName: '',
  studentAttendance: '',
  studentClass: '',
  prediction: '',
  simResult: null,
  fermentationNote: '',
  answers: {},
  refChange: '',
  refDaily: '',
  updatedAt: '',
};

function loadInitialState(): StudentState {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKey);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudentState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      answers: parsed.answers ?? {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<StudentState>(() => loadInitialState());
  const [pdfMessage, setPdfMessage] = useState<string>('');
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode errors gracefully
    }
  }, [state]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;
    audio.loop = true;

    const tryStartAudio = () => {
      if (userPausedRef.current) return;
      audio
        .play()
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch(() => {
          setIsMusicPlaying(false);
        });
    };

    tryStartAudio();

    const handleFirstGesture = () => {
      if (!userPausedRef.current && audio.paused) {
        tryStartAudio();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });
    window.addEventListener('touchstart', handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
    };
  }, []);

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsMusicPlaying(false);
    }
  };

  const updateState = (updater: (prev: StudentState) => StudentState) => {
    const timestamp = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setState((prev) => ({
      ...updater(prev),
      updatedAt: timestamp,
    }));
  };

  const handleSelectStage = (stage: StageIndex) => {
    setState((prev) => ({ ...prev, stage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setPdfMessage('');
    setState({
      ...DEFAULT_STATE,
      updatedAt: '',
    });
    try {
      localStorage.removeItem(APP_CONFIG.storageKey);
    } catch {
      // Ignore storage errors
    }
  };

  const handleDownloadPdf = () => {
    generateStudentPdf(state);
    setPdfMessage('Laporan PDF berhasil diunduh ke perangkatmu.');
  };

  return (
    <div className="min-h-screen bg-[#f4f8fb] text-slate-900 flex flex-col">
      <audio
        ref={audioRef}
        src={BACKGROUND_MUSIC_SRC}
        autoPlay
        loop
        preload="auto"
        aria-hidden="true"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onEnded={() => {
          const audio = audioRef.current;
          if (audio && !userPausedRef.current) {
            audio.currentTime = 0;
            audio.play().catch(() => {});
          }
        }}
      />

      <TopBar
        currentStage={state.stage}
        onSelectStage={handleSelectStage}
        onDownloadPdf={handleDownloadPdf}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <StudentBar
          studentName={state.studentName}
          studentAttendance={state.studentAttendance}
          studentClass={state.studentClass}
          updatedAt={state.updatedAt}
          isMusicPlaying={isMusicPlaying}
          onUpdateName={(studentName) =>
            updateState((prev) => ({ ...prev, studentName }))
          }
          onUpdateAttendance={(studentAttendance) =>
            updateState((prev) => ({ ...prev, studentAttendance }))
          }
          onUpdateClass={(studentClass) =>
            updateState((prev) => ({ ...prev, studentClass }))
          }
          onToggleMusic={handleToggleMusic}
          onReset={handleReset}
        />

        <MentorStrip currentStage={state.stage} />

        {state.stage === 0 && (
          <StagePemantik
            prediction={state.prediction}
            onChangePrediction={(prediction) =>
              updateState((prev) => ({ ...prev, prediction }))
            }
            onNextStage={() => handleSelectStage(1)}
          />
        )}

        {state.stage === 1 && (
          <StageEksplorasi
            simResult={state.simResult}
            fermentationNote={state.fermentationNote}
            onSaveSimulation={(simResult: SimulationResult) =>
              updateState((prev) => ({ ...prev, simResult }))
            }
            onChangeFermentationNote={(fermentationNote) =>
              updateState((prev) => ({ ...prev, fermentationNote }))
            }
            onPrevStage={() => handleSelectStage(0)}
            onNextStage={() => handleSelectStage(2)}
          />
        )}

        {state.stage === 2 && (
          <StagePenjelasan
            onPrevStage={() => handleSelectStage(1)}
            onNextStage={() => handleSelectStage(3)}
          />
        )}

        {state.stage === 3 && (
          <StagePenerapan
            answers={state.answers}
            onSelectAnswer={(questionId, value) =>
              updateState((prev) => ({
                ...prev,
                answers: { ...prev.answers, [questionId]: value },
              }))
            }
            onPrevStage={() => handleSelectStage(2)}
            onNextStage={() => handleSelectStage(4)}
          />
        )}

        {state.stage === 4 && (
          <StageRefleksi
            state={state}
            pdfMessage={pdfMessage}
            onChangeRefChange={(refChange) =>
              updateState((prev) => ({ ...prev, refChange }))
            }
            onChangeRefDaily={(refDaily) =>
              updateState((prev) => ({ ...prev, refDaily }))
            }
            onPrevStage={() => handleSelectStage(3)}
            onBackToStart={() => handleSelectStage(0)}
            onDownloadPdf={handleDownloadPdf}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            {APP_CONFIG.school} · {APP_CONFIG.subject} · {APP_CONFIG.topic}
          </span>
          <span>Media Pembelajaran Interaktif IPA Fase D</span>
        </div>
      </footer>
    </div>
  );
}
