import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600 dark:border-white/10 dark:bg-[#07090f] dark:text-slate-300">
      <div className="mx-auto max-w-[1260px] px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[1.08rem] font-bold tracking-[-0.03em] text-slate-950 dark:text-white"
            >
              <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-gradient-to-br from-indigo-500 to-violet-600 font-mono text-[0.78rem] font-bold text-white">
                ID
              </span>
              <span>
                Inno<span className="text-indigo-600 dark:text-indigo-400">Dare</span><span className="text-red-600 dark:text-red-400">Devil</span>
              </span>
            </Link>
            <p className="mt-4 max-w-[330px] text-[0.9rem] leading-[1.65] text-slate-600 dark:text-slate-400">
              Dare to Innovate. Build Beyond. Custom software, SaaS, AI &amp; cloud engineering
              proven by our live platforms.
            </p>
            <p className="mt-3.5 font-mono text-[0.72rem] text-slate-500 dark:text-slate-400">
              IndiChat Organization · IndiChat · ServerHeartbeat · GitSQL
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[0.74rem] font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
              Engineering Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-[0.88rem]">
              <li>
                <Link href="/services#product-engineering" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  Product &amp; MVP Engineering
                </Link>
              </li>
              <li>
                <Link href="/services#saas" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  Multi-Tenant SaaS Systems
                </Link>
              </li>
              <li>
                <Link href="/services#ai" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  Applied AI, RAG &amp; Agents
                </Link>
              </li>
              <li>
                <Link href="/services#cloud" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  Cloud, DevOps &amp; Telemetry
                </Link>
              </li>
              <li>
                <Link href="/services#realtime" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  Real-Time &amp; E2EE
                </Link>
              </li>
              <li>
                <Link href="/services#squads" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  Dedicated Squads &amp; QA
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[0.74rem] font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
              Live Products
            </h4>
            <ul className="mt-4 space-y-2.5 text-[0.88rem]">
              <li>
                <Link
                  href="/indichat-organization"
                  className="font-semibold text-emerald-600 transition hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  IndiChat Organization (Highlight) →
                </Link>
              </li>
              <li>
                <a
                  href="https://www.indichat.info/organization"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  indichat.info/organization ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.indichat.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  IndiChat App ↗
                </a>
              </li>
              <li>
                <a
                  href="https://server-heartbeat.innodaredevil.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  ServerHeartbeat ↗
                </a>
              </li>
              <li>
                <a
                  href="https://git-sql.innodaredevil.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  GitSQL ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[0.74rem] font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-[0.88rem]">
              <li>
                <Link href="/" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  Work &amp; Architecture
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  About &amp; Principles
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  Engineering Insights
                </Link>
              </li>
              <li>
                <Link href="/about#faq" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                  Contact &amp; Scoping
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 text-[0.84rem] text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row sm:items-center">
          <span>© 2026 InnoDareDevil · Dare to Innovate. Build Beyond.</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-slate-950 dark:hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-slate-950 dark:hover:text-white">Terms</Link>
            <a href="#top" className="font-semibold text-slate-950 hover:underline dark:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
