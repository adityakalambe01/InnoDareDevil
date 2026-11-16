import Link from "next/link";

const capabilities = [
  "Software engineering",
  "Artificial intelligence",
  "Digital products",
];

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 lg:px-10">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Inno<span className="text-violet-300">Dare</span>Devil
        </Link>
        <Link className="quiet-link rounded-full border border-white/15 px-5 py-2.5 text-sm" href="#solutions">
          What we do <span aria-hidden="true">↓</span>
        </Link>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-24 pt-16 lg:px-10 lg:pb-32">
        <p className="eyebrow mb-7 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-violet-200">
          <span className="h-px w-8 bg-violet-300" /> Dare to Innovate. Build Beyond.
        </p>
        <h1 className="max-w-5xl text-5xl font-medium leading-[1.03] tracking-[-0.055em] sm:text-7xl lg:text-[6.5rem]">
          We Build Beyond <span className="headline-accent">Imagination.</span>
        </h1>
        <div className="mt-9 grid gap-10 sm:grid-cols-[minmax(0,31rem)_1fr] sm:items-end">
          <p className="max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
            We transform ambitious ideas into powerful digital experiences through software engineering, artificial intelligence, and emerging technologies.
          </p>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <Link className="primary-button rounded-full px-6 py-3.5 text-sm font-semibold" href="#solutions">
              Explore Our Solutions <span aria-hidden="true">↗</span>
            </Link>
            <Link className="secondary-button rounded-full px-6 py-3.5 text-sm font-semibold" href="#solutions">
              See our capabilities
            </Link>
          </div>
        </div>
        <div id="solutions" className="mt-24 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
          {capabilities.map((item, index) => (
            <div key={item} className="flex items-center gap-4 text-sm text-white/55">
              <span className="font-mono text-xs text-violet-300">0{index + 1}</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>
      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-2 border-t border-white/10 px-6 py-6 text-xs text-white/40 sm:flex-row sm:justify-between lg:px-10">
        <span>© InnoDareDevil</span>
        <span>Ideas made real through technology.</span>
      </footer>
    </main>
  );
}
