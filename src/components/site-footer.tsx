import Link from "next/link";

export const CONTACT_EMAIL = "hello@agentradar.tech";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#060a10]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm text-slate-400 md:grid-cols-3">
        <div>
          <p className="font-semibold text-slate-200">AgentRadar</p>
          <p className="mt-2 leading-relaxed">
            The independent radar of MCP servers and AI agents for e-commerce.
            Curated, verified, updated weekly.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-200">Explore</p>
          <ul className="mt-2 space-y-1.5">
            <li><Link href="/#directory" className="hover:text-emerald-300">Directory</Link></li>
            <li><Link href="/digest" className="hover:text-emerald-300">Weekly digest</Link></li>
            <li><Link href="/get-featured" className="hover:text-emerald-300">Get featured</Link></li>
            <li><Link href="/about" className="hover:text-emerald-300">Methodology</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-slate-200">For vendors</p>
          <p className="mt-2 leading-relaxed">
            Listing is free. Featured placements and digest sponsorships are paid in
            crypto (USDT, USDC, BTC) — no banks, any country.
          </p>
          <p className="mt-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-emerald-300 hover:text-emerald-200"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-slate-800/60 py-4 text-center text-xs text-slate-400">
        © 2026 AgentRadar · Independent index · Verified against the official MCP registry and vendor docs
      </div>
    </footer>
  );
}
