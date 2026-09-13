'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Dices,
  Lock,
  RefreshCw,
  Sparkles,
  Unlock,
} from 'lucide-react';
import ShapeView from './ShapeView';
import { PROMPTS } from './data';
import {
  ChaosMode,
  generateShape,
  GeneratedShape,
  LEVEL_LABELS,
} from './shapes';

const MODES: { id: ChaosMode; label: string }[] = [
  { id: 'tranqui', label: 'Tranqui' },
  { id: 'normal', label: 'Normal' },
  { id: 'caos', label: 'Caos' },
];

const SIZES: { id: number; label: string }[] = [
  { id: 6, label: 'Corta' },
  { id: 12, label: 'Normal' },
  { id: 18, label: 'Larga' },
];

const STORAGE_KEY = 'taller-formas-paginas';

const progressFor = (filled: number, size: number) =>
  size <= 1 ? 0 : Math.min(1, filled / (size - 1));

export default function ShapesPromptsExercise({
  onBack,
}: {
  onBack: () => void;
}) {
  const [mode, setMode] = useState<ChaosMode>('normal');
  const [size, setSize] = useState(12);
  const [page, setPage] = useState<GeneratedShape[]>([]);
  const [current, setCurrent] = useState<GeneratedShape | null>(null);
  const [prompt, setPrompt] = useState<{ emoji: string; label: string } | null>(
    null,
  );
  const [completed, setCompleted] = useState(0);

  const unlocked = prompt !== null;

  const reset = useCallback((nextMode: ChaosMode) => {
    setPage([]);
    setPrompt(null);
    setCurrent(generateShape(0, nextMode));
  }, []);

  // First shape + restore the page counter.
  useEffect(() => {
    setCurrent(generateShape(0, 'normal'));
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setCompleted(parseInt(saved, 10) || 0);
    } catch {
      /* localStorage unavailable — no problem */
    }
  }, []);

  const bumpCompleted = useCallback(() => {
    setCompleted((c) => {
      const next = c + 1;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const drewIt = useCallback(() => {
    if (!current || unlocked) return;
    const filled = [...page, current];
    setPage(filled);
    if (filled.length >= size) {
      setPrompt(PROMPTS[Math.floor(Math.random() * PROMPTS.length)]);
      bumpCompleted();
    } else {
      setCurrent(generateShape(progressFor(filled.length, size), mode));
    }
  }, [current, unlocked, page, size, mode, bumpCompleted]);

  const anotherShape = useCallback(() => {
    if (unlocked) return;
    setCurrent(generateShape(progressFor(page.length, size), mode));
  }, [unlocked, page.length, size, mode]);

  const changeMode = (m: ChaosMode) => {
    setMode(m);
    reset(m);
  };
  const changeSize = (s: number) => {
    setSize(s);
    reset(mode);
  };

  const cells = useMemo(
    () => Array.from({ length: size }, (_, i) => page[i] || null),
    [size, page],
  );

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-5">
      {/* Header */}
      <div className="mb-4 flex items-center gap-3">
        <button
          onClick={onBack}
          aria-label="Volver"
          className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-white">Formas y prompts</h1>
          <p className="text-xs text-slate-400">
            {completed > 0
              ? `${completed} ${
                  completed === 1 ? 'página' : 'páginas'
                } completada${completed === 1 ? '' : 's'}`
              : 'Llena la página y desbloquea el prompt'}
          </p>
        </div>
      </div>

      {/* Settings pills */}
      <div className="mb-4 flex flex-wrap gap-2">
        <PillGroup
          options={MODES.map((m) => ({ id: m.id, label: m.label }))}
          value={mode}
          onChange={(v) => changeMode(v as ChaosMode)}
          label="Locura"
        />
        <PillGroup
          options={SIZES.map((s) => ({ id: String(s.id), label: s.label }))}
          value={String(size)}
          onChange={(v) => changeSize(parseInt(v, 10))}
          label="Página"
        />
      </div>

      {!unlocked ? (
        <>
          {/* Current shape to draw */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#24374f] to-[#1a2942] p-6 shadow-xl">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium capitalize text-sky-300">
                {current?.name ?? '...'}
              </span>
              <LevelDots level={current?.level ?? 1} />
            </div>
            <div className="grid place-items-center py-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={JSON.stringify(current?.paths) + page.length}
                  initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.25 }}
                  className="text-sky-200"
                >
                  {current && (
                    <ShapeView
                      shape={current}
                      className="h-40 w-40"
                      strokeWidth={3.2}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="text-center text-xs text-slate-400">
              Dibuja esta forma en tu hoja. Cuando la tengas, márcala.
            </p>
          </div>

          {/* Actions */}
          <div className="mt-4 flex gap-3">
            <button
              onClick={anotherShape}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white/10 py-3.5 font-medium text-white transition hover:bg-white/20"
            >
              <Dices size={18} /> Otra forma
            </button>
            <button
              onClick={drewIt}
              className="flex flex-[1.4] items-center justify-center gap-2 rounded-2xl bg-sky-500 py-3.5 font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
            >
              <Check size={18} /> Ya la dibujé
            </button>
          </div>

          {/* The page filling up */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">
                Tu página
              </span>
              <span className="text-sm text-slate-400">
                {page.length}/{size}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {cells.map((cell, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-2xl border ${
                    cell
                      ? 'border-transparent bg-white/5'
                      : 'border-white/15 border-dashed bg-transparent'
                  } grid place-items-center`}
                >
                  {cell && (
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-2 text-sky-300/80"
                    >
                      <ShapeView
                        shape={cell}
                        className="h-full w-full"
                        strokeWidth={4}
                      />
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Locked prompt banner */}
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-slate-400">
              <Lock size={20} />
            </div>
            <div>
              <p className="font-medium text-slate-200">Prompt bloqueado</p>
              <p className="text-xs text-slate-400">
                Faltan {size - page.length}{' '}
                {size - page.length === 1 ? 'forma' : 'formas'} para saber qué
                dibujar
              </p>
            </div>
          </div>
        </>
      ) : (
        /* Unlocked reveal */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="relative mt-2 flex flex-col items-center overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-600 p-8 text-center shadow-xl">
            <motion.div
              initial={{ scale: 0.6, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 12 }}
              className="mb-2 grid h-14 w-14 place-items-center rounded-full bg-white/20 text-white"
            >
              <Unlock size={26} />
            </motion.div>
            <p className="text-sm font-medium uppercase tracking-wide text-white/80">
              ¡Página llena! Ahora dibuja...
            </p>
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 180 }}
              className="my-3 text-7xl"
            >
              {prompt?.emoji}
            </motion.div>
            <h2 className="text-3xl font-bold capitalize text-white">
              {prompt?.label}
            </h2>
            <p className="text-white/85 mt-3 max-w-xs text-sm">
              Usa las {size} formas que has dibujado como base. Cada forma es un{' '}
              {prompt?.label.replace(/s$/, '')} distinto. ¡No lo pienses, juega!
            </p>
          </div>

          {/* Recap of the page you drew */}
          <div className="mt-5 grid grid-cols-6 gap-2 opacity-80">
            {page.map((s, i) => (
              <div key={i} className="aspect-square text-sky-300">
                <ShapeView
                  shape={s}
                  className="h-full w-full"
                  strokeWidth={5}
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={onBack}
              className="flex-1 rounded-2xl bg-white/10 py-3.5 font-medium text-white transition hover:bg-white/20"
            >
              Salir
            </button>
            <button
              onClick={() => reset(mode)}
              className="flex flex-[1.4] items-center justify-center gap-2 rounded-2xl bg-sky-500 py-3.5 font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
            >
              <RefreshCw size={18} /> Nueva página
            </button>
          </div>
        </motion.div>
      )}

      {/* subtle helper when starting fresh */}
      {!unlocked && page.length === 0 && (
        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
          <Sparkles size={13} /> Cuanto más avanzas, más locas se vuelven las
          formas
        </p>
      )}
    </div>
  );
}

function LevelDots({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="mr-1 text-xs text-slate-400">{LEVEL_LABELS[level]}</span>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${
            i <= level ? 'bg-sky-400' : 'bg-white/15'
          }`}
        />
      ))}
    </div>
  );
}

function PillGroup({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-white/5 p-1">
      <span className="px-2 text-xs text-slate-500">{label}</span>
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
            value === o.id
              ? 'bg-sky-500 text-white'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
