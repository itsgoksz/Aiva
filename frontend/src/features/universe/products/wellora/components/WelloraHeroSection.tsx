import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, MessageSquareText } from 'lucide-react';
import { glideTo } from '../glideTo';

interface LoggedItem {
  name: string;
  portion: string;
  kcal: number;
}

interface SampleMeal {
  id: string;
  label: string;
  text: string;
  items: LoggedItem[];
  protein: number;
  carbs: number;
  fat: number;
  fibre: number;
}

// Copied from what Wellora's own meal parser returns for each sentence. Re-run it there before changing a number.
const SAMPLE_MEALS: SampleMeal[] = [
  {
    id: 'idli',
    label: 'Idli, vada, sambar',
    text: '2 idli, 1 vada and sambar for breakfast',
    items: [
      { name: 'Steamed Idli', portion: '2 idlis', kcal: 116 },
      { name: 'Medu Vada', portion: '1 piece', kcal: 145 },
      { name: 'Sambar', portion: '1 katori', kcal: 90 },
    ],
    protein: 12.5, carbs: 52.5, fat: 10.7, fibre: 6.9,
  },
  {
    id: 'paneer',
    label: 'Roti, palak paneer',
    text: '2 roti with palak paneer for lunch',
    items: [
      { name: 'Chapati', portion: '2 chapatis', kcal: 146 },
      { name: 'Palak Paneer', portion: '1 katori', kcal: 173 },
    ],
    protein: 12.9, carbs: 32.5, fat: 15.1, fibre: 7.3,
  },
  {
    id: 'coffee',
    label: 'Coffee, biscuits',
    text: 'a filter coffee and 2 marie biscuits',
    items: [
      { name: 'Filter Coffee', portion: '1 cup, milk and sugar', kcal: 110 },
      { name: 'Marie Biscuit', portion: '2 biscuits', kcal: 60 },
    ],
    protein: 4.2, carbs: 24.6, fat: 6, fibre: 0.3,
  },
  {
    id: 'biryani',
    label: 'Biryani, raita',
    text: '1 plate chicken biryani and raita',
    items: [
      { name: 'Chicken Biryani', portion: '1 plate', kcal: 623 },
      { name: 'Boondi Raita', portion: '1 katori', kcal: 145 },
    ],
    protein: 36.3, carbs: 86.5, fat: 31.3, fibre: 3.3,
  },
];

const FACTS = [
  { value: '4,100+', label: 'foods built in' },
  { value: 'Offline', label: 'everyday logging' },
  { value: 'Both', label: 'iPhone and Android' },
];

export default function WelloraHeroSection() {
  const [meal, setMeal] = useState<SampleMeal>(SAMPLE_MEALS[0]);
  const kcal = meal.items.reduce((sum, item) => sum + item.kcal, 0);
  const macros = [
    { label: 'Protein', value: meal.protein, color: '#fb923c' },
    { label: 'Carbs', value: meal.carbs, color: '#34d399' },
    { label: 'Fat', value: meal.fat, color: '#60a5fa' },
    { label: 'Fibre', value: meal.fibre, color: '#c084fc' },
  ];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 overflow-hidden bg-transparent">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-[15%] left-[20%] w-[600px] h-[600px] rounded-full blur-[140px] opacity-25"
          style={{ background: 'radial-gradient(circle, #2ECC71 0%, rgba(16, 185, 129, 0) 70%)' }}
        />
      </div>

      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/40 mb-6 text-[13px] font-medium text-emerald-300"
            >
              Coming soon to the App Store and Google Play
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white leading-[1.08] mb-6"
            >
              Log food the way{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2ECC71] via-emerald-300 to-teal-200 font-semibold">
                India eats.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-neutral-300 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              Type it or say it in plain words. Wellora knows idlis by the piece, sabzi by the katori and biryani by the plate, so you never have to guess the grams.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <a
                href="#story"
                onClick={glideTo('story')}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm text-[#060C08] bg-[#2ECC71] hover:bg-[#27ae60] transition-colors duration-200 flex items-center gap-2"
                style={{ boxShadow: '0 8px 24px rgba(46, 204, 113, 0.35)' }}
              >
                <span>Why I built this</span>
                <ChevronRight size={16} />
              </a>
            </motion.div>

            <dl className="grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0 pt-5 border-t border-white/[0.08] text-left">
              {FACTS.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse">
                  <dt className="text-xs text-neutral-400 mt-0.5">{fact.label}</dt>
                  <dd className="text-xl font-semibold text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <motion.div
            id="try"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full max-w-lg lg:max-w-xl scroll-mt-28 rounded-3xl p-5 sm:p-7 bg-[#09130D]/90 border border-emerald-500/20 backdrop-blur-xl shadow-2xl shadow-emerald-950/40"
          >
            <h2 className="text-base font-semibold text-white">One sentence, a full entry</h2>
            <p className="mt-1 mb-5 text-[13px] text-neutral-400">Pick a meal. These are the app&rsquo;s own results.</p>

            <div className="grid grid-cols-2 gap-2 mb-5">
              {SAMPLE_MEALS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  aria-pressed={sample.id === meal.id}
                  onClick={() => setMeal(sample)}
                  className={`px-3 py-2.5 rounded-xl text-[13px] font-medium text-left cursor-pointer border transition-colors ${
                    sample.id === meal.id
                      ? 'bg-emerald-500/20 border-emerald-400/50 text-white'
                      : 'bg-white/[0.02] border-white/[0.06] text-neutral-400 hover:text-neutral-200 hover:bg-white/[0.05]'
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={meal.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <p className="flex items-start gap-3 p-4 rounded-2xl bg-black/40 border border-white/[0.06] mb-4 text-[15px] text-neutral-100">
                  <MessageSquareText size={17} className="mt-0.5 shrink-0 text-emerald-400" />
                  {meal.text}
                </p>

                <div className="rounded-2xl p-4 sm:p-5 bg-emerald-950/20 border border-emerald-500/20 min-h-[292px]">
                  <p className="text-4xl font-display font-semibold text-white tabular-nums">
                    {kcal} <span className="text-base font-normal text-neutral-400">kcal</span>
                  </p>
                  <ul className="mt-4 divide-y divide-white/[0.07]">
                    {meal.items.map((item) => (
                      <li key={item.name} className="flex items-baseline justify-between gap-3 py-2 text-sm">
                        <span className="text-neutral-100">{item.name} <span className="text-neutral-500">{item.portion}</span></span>
                        <span className="text-neutral-300 tabular-nums">{item.kcal}</span>
                      </li>
                    ))}
                  </ul>
                  <dl className="mt-4 grid grid-cols-4 gap-2">
                    {macros.map((macro) => (
                      <div key={macro.label}>
                        <dt className="text-xs" style={{ color: macro.color }}>{macro.label}</dt>
                        <dd className="mt-0.5 text-[15px] font-semibold text-white tabular-nums">{macro.value} g</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
