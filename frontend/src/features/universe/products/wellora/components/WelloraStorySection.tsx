/** The founder's own account of why Wellora exists. Change the facts only with the founder. */
export default function WelloraStorySection() {
  return (
    <section className="py-24 relative bg-transparent">
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-5xl">
        <div className="rounded-3xl p-6 sm:p-10 lg:p-12 bg-[#0A150E] border border-white/[0.07] grid lg:grid-cols-[1fr_1.25fr] gap-6 lg:gap-14">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight text-white leading-[1.12]">
              I built Wellora because I needed it.
            </h2>
            <p className="mt-4 text-sm text-neutral-400">From the maker of Wellora</p>
          </div>
          <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-neutral-300">
            <p>
              At the start of 2023 I went back to the gym, took up boxing, swam, did a lot of cardio, and tracked my macros in a food app. It worked for me.
            </p>
            <p>
              Then more and more of the features I relied on became paid, and the app no longer felt like the one I had started with.
            </p>
            <p>
              Meanwhile I had become a software engineer. When I wanted to track again, I decided to build the app I was missing. It began about two years ago as a simple food assistant with one job: write what you ate in your own words, and it&rsquo;s logged.
            </p>
            <p className="text-white">
              That is still the heart of Wellora. Fast, accurate logging for the food we actually eat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
