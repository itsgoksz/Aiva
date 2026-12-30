export default function WelloraFinalCTA() {
  return (
    <section className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, transparent, #060C08 22%)" }}>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-[160px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2ECC71 0%, transparent 70%)' }}
      />
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 mx-auto text-center max-w-3xl">
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-6 leading-tight">
          Eat what you eat. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2ECC71] via-emerald-300 to-teal-200">
            Log it in a sentence.
          </span>
        </h2>
        <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
          Wellora is coming soon to iPhone and Android.
        </p>
      </div>
    </section>
  );
}
