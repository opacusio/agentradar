import Link from "next/link";

export function RadarLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14" stroke="#34d399" strokeOpacity="0.25" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="9" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="4" stroke="#34d399" strokeOpacity="0.8" strokeWidth="1.5" />
      <circle cx="22" cy="10" r="2.2" fill="#34d399" />
      <path d="M16 16 L22 10" stroke="#34d399" strokeOpacity="0.7" strokeWidth="1.5" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070b12]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-100">
          <RadarLogo />
          <span className="text-lg tracking-tight">
            Agent<span className="text-emerald-400">Radar</span>
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-400">
          <Link href="/#directory" className="hover:text-emerald-300">Directory</Link>
          <Link href="/digest" className="hover:text-emerald-300">Weekly digest</Link>
          <Link href="/about" className="hover:text-emerald-300">Methodology</Link>
        </nav>
        <Link
          href="/get-featured"
          className="ml-auto rounded-lg bg-emerald-500 px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          Get featured
        </Link>
      </div>
    </header>
  );
}
