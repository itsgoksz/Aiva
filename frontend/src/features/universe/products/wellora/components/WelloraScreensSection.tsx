import { useState } from 'react';

const SCREENS = [
  { id: 'home', title: 'Home', text: 'Calories left, protein, carbs, fat and fibre for the day, with a calendar of the days before.' },
  { id: 'companion', title: 'Companion', text: 'Log a meal in plain words, or ask how much protein is left today and how your week went.' },
  { id: 'timeline', title: 'Timeline', text: 'Everything you logged, grouped by meal. Edit or delete any entry.' },
  { id: 'arena', title: 'Arena', text: 'A side of fun: levels, a daily quest, walks, and a Family Circle where everyone chooses what they share.' },
];

export default function WelloraScreensSection() {
  const [active, setActive] = useState(SCREENS[0]);
  return (
    <section className="py-24 relative bg-transparent">
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-5xl">
        <div className="grid md:grid-cols-[1fr_auto] items-center gap-6 md:gap-16">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white mb-5 md:mb-7">Your whole day, at a glance</h2>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {SCREENS.map((screen) => (
                <button
                  key={screen.id}
                  type="button"
                  aria-pressed={screen.id === active.id}
                  onClick={() => setActive(screen)}
                  className={`px-4 py-3 md:p-4 rounded-2xl text-left cursor-pointer border transition-colors ${
                    screen.id === active.id ? 'bg-[#0d1f14] border-emerald-500/40' : 'bg-[#0A150E] border-white/[0.06] hover:bg-[#0d1a12]'
                  }`}
                >
                  <span className="block text-[15px] font-semibold text-white">{screen.title}</span>
                  <span className="hidden md:block mt-1 text-sm text-neutral-400 leading-relaxed">{screen.text}</span>
                </button>
              ))}
            </div>
            <p className="md:hidden mt-2 px-4 py-3 rounded-2xl bg-[#0A150E] text-sm text-neutral-300 leading-relaxed min-h-[5.8em]">{active.text}</p>
          </div>
          <figure className="justify-self-center">
            <img
              src={`/wellora/${active.id}.jpg`}
              alt={`Wellora ${active.title} screen`}
              width={544}
              height={1180}
              className="w-auto h-[min(56svh,560px)] md:h-[min(66svh,600px)] rounded-[2rem] border border-white/15 shadow-2xl shadow-black/70"
            />
            <figcaption className="mt-2 mx-auto w-fit px-2.5 py-1 rounded-full bg-[#0A150E] text-xs text-neutral-400">Real screens, demo data</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
