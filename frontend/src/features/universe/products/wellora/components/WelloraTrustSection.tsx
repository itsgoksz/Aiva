const POINTS = [
  { title: 'It tells you how sure it is', text: 'Every food shows whether its values are verified, estimated or from the community. If a label can’t be read, Wellora asks you.' },
  { title: 'It works without a signal', text: 'Everyday logging happens on your phone, with no AI model behind it. If you use an account, it syncs when you are back online.' },
  { title: 'Your data isn’t for sale', text: 'We don’t sell your data or use it for ads. Label photos and order screenshots are read on your phone and not uploaded. You can delete your account from Settings.' },
  { title: 'It connects to what you have', text: 'Apple Health and Apple Watch on iPhone, Health Connect on Android, home screen widgets, and workouts from Hevy Pro.' },
];

export default function WelloraTrustSection() {
  return (
    <section className="py-24 relative bg-transparent">
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white">Honest numbers, and your own data</h2>
        </div>
        <dl className="grid md:grid-cols-2 gap-3 sm:gap-4">
          {POINTS.map((point) => (
            <div key={point.title} className="rounded-2xl p-5 sm:p-7 bg-[#0A150E] border border-white/[0.07]">
              <dt className="text-lg font-semibold text-white">{point.title}</dt>
              <dd className="mt-2 text-sm sm:text-[15px] text-neutral-400 leading-relaxed">{point.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
