'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  ChevronDown,
  Home as HomeIcon,
  Lock,
  Play,
  Shuffle,
  Sparkles,
  User,
} from 'lucide-react';
import { EXERCISES, Exercise } from './data';
import ShapesPromptsExercise from './ShapesPromptsExercise';

type View = { screen: 'home' } | { screen: 'exercise'; id: string };

const TABS = ['Ejercicios', 'Favoritos', 'Rachas'] as const;

export default function DrawingLab() {
  const [view, setView] = useState<View>({ screen: 'home' });
  const [tab, setTab] = useState<(typeof TABS)[number]>('Ejercicios');

  const open = (ex: Exercise) => {
    if (ex.available) setView({ screen: 'exercise', id: ex.id });
  };

  const surpriseMe = () => {
    const playable = EXERCISES.filter((e) => e.available);
    const chosen = playable[Math.floor(Math.random() * playable.length)];
    if (chosen) setView({ screen: 'exercise', id: chosen.id });
  };

  if (view.screen === 'exercise' && view.id === 'formas') {
    return (
      <AppFrame>
        <ShapesPromptsExercise onBack={() => setView({ screen: 'home' })} />
      </AppFrame>
    );
  }

  return (
    <AppFrame>
      <Home tab={tab} setTab={setTab} onOpen={open} onSurprise={surpriseMe} />
    </AppFrame>
  );
}

// Dark app shell with the fixed bottom nav, like the reference app.
function AppFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#141d2b] via-[#0e1420] to-[#080b12] text-white">
      <div className="pb-24">{children}</div>
      <BottomNav />
    </div>
  );
}

function Home({
  tab,
  setTab,
  onOpen,
  onSurprise,
}: {
  tab: (typeof TABS)[number];
  setTab: (t: (typeof TABS)[number]) => void;
  onOpen: (ex: Exercise) => void;
  onSurprise: () => void;
}) {
  const available = useMemo(() => EXERCISES.filter((e) => e.available), []);
  const soon = useMemo(() => EXERCISES.filter((e) => !e.available), []);

  return (
    <div className="mx-auto w-full max-w-md px-5 pt-6">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <button className="flex items-center gap-1.5 text-2xl font-bold">
          Mi taller <ChevronDown size={22} className="mt-1 text-slate-400" />
        </button>
        <div className="flex items-center gap-3">
          <IconCircle>
            <Bell size={20} />
          </IconCircle>
          <IconCircle>
            <User size={20} />
          </IconCircle>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-5 flex items-center gap-5 text-lg">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`font-semibold transition ${
              tab === t ? 'text-white' : 'text-slate-500'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Ejercicios' && (
        <>
          {/* Surprise-me hero */}
          <button
            onClick={onSurprise}
            className="mb-5 flex w-full items-center gap-4 rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-600 p-5 text-left shadow-lg shadow-sky-900/40 transition active:scale-[0.99]"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/20">
              <Shuffle size={24} />
            </div>
            <div>
              <p className="text-lg font-bold leading-tight">¿Bloqueada?</p>
              <p className="text-white/85 text-sm">
                Dame un ejercicio al azar y a dibujar
              </p>
            </div>
          </button>

          {/* Available exercises */}
          <div className="grid grid-cols-2 gap-3.5">
            {available.map((ex) => (
              <ExerciseCard key={ex.id} ex={ex} onOpen={onOpen} />
            ))}
          </div>

          {/* Coming soon */}
          <div className="mb-3 mt-8 flex items-center gap-2">
            <Sparkles size={16} className="text-sky-400" />
            <h2 className="text-sm font-semibold text-slate-300">
              Próximamente · elige cuáles añadimos
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            {soon.map((ex) => (
              <ExerciseCard key={ex.id} ex={ex} onOpen={onOpen} />
            ))}
          </div>
        </>
      )}

      {tab === 'Favoritos' && (
        <EmptyState
          emoji="⭐"
          title="Aún no hay favoritos"
          text="Marca los ejercicios que más te gusten para tenerlos a mano."
        />
      )}
      {tab === 'Rachas' && (
        <EmptyState
          emoji="🔥"
          title="Tu racha de dibujo"
          text="Dibuja un poco cada día. Aquí verás cuántos días seguidos llevas."
        />
      )}
    </div>
  );
}

function ExerciseCard({
  ex,
  onOpen,
}: {
  ex: Exercise;
  onOpen: (ex: Exercise) => void;
}) {
  return (
    <motion.button
      whileTap={{ scale: ex.available ? 0.97 : 1 }}
      onClick={() => onOpen(ex)}
      className={`relative flex h-44 flex-col justify-between rounded-3xl p-4 text-left transition ${
        ex.available
          ? 'bg-gradient-to-br from-[#22344b] to-[#18263a] shadow-lg'
          : 'bg-[#161f2d]'
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="text-3xl">{ex.emoji}</span>
        {ex.available ? (
          <span className="grid h-9 w-9 place-items-center rounded-full bg-sky-500 text-white shadow-md shadow-sky-500/30">
            <Play size={16} className="ml-0.5" fill="currentColor" />
          </span>
        ) : (
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-slate-500">
            <Lock size={15} />
          </span>
        )}
      </div>
      <div>
        <h3
          className={`text-base font-semibold leading-tight ${
            ex.available ? 'text-white' : 'text-slate-300'
          }`}
        >
          {ex.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-slate-400">{ex.tagline}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {ex.trains.slice(0, 2).map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-slate-400"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

function EmptyState({
  emoji,
  title,
  text,
}: {
  emoji: string;
  title: string;
  text: string;
}) {
  return (
    <div className="mt-16 flex flex-col items-center px-8 text-center">
      <span className="mb-3 text-5xl">{emoji}</span>
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <p className="mt-1.5 text-sm text-slate-400">{text}</p>
    </div>
  );
}

function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <button className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10">
      {children}
    </button>
  );
}

function BottomNav() {
  const items = [
    { icon: HomeIcon, label: 'Casa', active: true },
    { icon: Sparkles, label: 'Ejercicios', active: false },
    { icon: Shuffle, label: 'Aleatorio', active: false },
    { icon: User, label: 'Yo', active: false },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-white/10 bg-[#0b0f18]/95 backdrop-blur">
      <div className="mx-auto flex max-w-md items-center justify-around px-6 py-3">
        {items.map((it) => (
          <div
            key={it.label}
            className={`flex flex-col items-center gap-1 text-[11px] ${
              it.active ? 'text-sky-400' : 'text-slate-500'
            }`}
          >
            <it.icon size={22} />
            {it.label}
          </div>
        ))}
      </div>
    </nav>
  );
}
