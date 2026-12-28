import type { Metadata } from "next";
import { CopyField } from "@/components/copy-field";
import { FeatureForm } from "@/components/feature-form";
import { PAYMENT } from "@/lib/payment";

export const metadata: Metadata = {
  title: "Get featured",
  description:
    "Put your MCP server or AI agent in front of e-commerce store teams and builders. Featured listings, digest sponsorships and vendor reports — paid in crypto.",
};

const tiers = [
  {
    name: "Featured listing",
    price: "$49",
    period: "/mo",
    points: [
      "Pinned at the top of your category",
      "Homepage rotation in Editor's picks slot",
      "Badged 'Featured' — always labeled",
      "Link + one-liner + logo slot",
    ],
  },
  {
    name: "Digest sponsorship",
    price: "$150",
    period: "/issue",
    points: [
      "60-word slot in the Monday digest",
      "Your server in front of store teams & builders",
      "One link, tracked",
      "Archive link on the digest page",
    ],
  },
  {
    name: "Vendor report",
    price: "$99",
    period: "one-time",
    points: [
      "Deep-dive: what your server does, verified",
      "Comparison table vs. category neighbors",
      "Published in the directory with a 'Report' badge",
      "You get the raw data too",
    ],
  },
];

export default function GetFeaturedPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        Get in front of the agent economy
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
        The Shopify App Store alone holds 30,000+ apps fighting for visibility, and
        shopping agents are rewriting discovery. AgentRadar is where store teams and
        builders pick their agent stack. Listing in the directory is free and always
        will be — placements below are how you jump the queue.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
          >
            <h2 className="font-semibold text-slate-100">{t.name}</h2>
            <p className="mt-3">
              <span className="font-mono text-3xl font-bold text-emerald-400">{t.price}</span>
              <span className="ml-1 text-sm text-slate-500">{t.period}</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              {t.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-emerald-400">→</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-slate-100">How crypto payment works</h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-400">
            <li>
              <span className="font-semibold text-slate-200">1. Send the form.</span>{" "}
              No prepayment, no account needed. Tell us what you built and where it lives.
            </li>
            <li>
              <span className="font-semibold text-slate-200">2. Pay in USDT.</span>{" "}
              Send the amount in USDT on TRON (TRC-20) to the wallet below — scan the
              QR or copy the address. ≈$1 fee, confirms in minutes, no banks, no
              borders, no chargebacks. Prefer USDC, BTC or 300+ other coins? Ask for
              a payment link in the form.
            </li>
            <li>
              <span className="font-semibold text-slate-200">3. Live in 48 hours.</span>{" "}
              Once the transaction confirms on-chain, your placement goes live. Cancel
              any month.
            </li>
          </ol>

          <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/40 p-5">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/usdt-trc20-qr.png"
                alt="QR code: AgentRadar USDT TRC-20 receive address"
                width={140}
                height={140}
                className="h-[140px] w-[140px] shrink-0 rounded-lg border border-slate-700 bg-white p-2"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400">Direct payment wallet</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-200">
                  USDT · TRC-20 (TRON network)
                </p>
                <div className="mt-3">
                  <CopyField value={PAYMENT.usdtTrc20} />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  Already paid? Paste your transaction hash into the form to skip the
                  queue. Always double-check the address on this page before sending —
                  crypto transfers are irreversible.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4 text-xs leading-relaxed text-slate-500">
            Editorial independence: paid placements are always labeled and never affect
            verification results or category ordering. Verified data on this site comes
            from the official MCP registry and vendor documentation — see our methodology.
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Questions before paying? Write to{" "}
            <a
              href="mailto:hello@agentradar.tech"
              className="font-medium text-emerald-300 hover:text-emerald-200"
            >
              hello@agentradar.tech
            </a>{" "}
            — we reply within a day.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">Request placement</h2>
          <div className="mt-4">
            <FeatureForm />
          </div>
        </div>
      </div>
    </div>
  );
}
