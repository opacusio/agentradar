import fs from "fs";
import path from "path";

// Cloud runtime (ZCode Sites) provides writable $DATA_DIR; locally we use ./data.
const DATA_DIR = process.env.DATA_DIR
  ? path.join(process.env.DATA_DIR, "agentradar")
  : path.join(process.cwd(), "data");

function ensureFile(name: string): string {
  const file = path.join(DATA_DIR, name);
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(file)) fs.writeFileSync(file, "[]");
  return file;
}

function readJson<T>(file: string): T[] {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as T[];
  } catch {
    return [];
  }
}

function appendJson<T>(file: string, entry: T): void {
  const rows = readJson<T>(file);
  rows.push(entry);
  fs.writeFileSync(file, JSON.stringify(rows, null, 2));
}

export interface Subscriber {
  email: string;
  createdAt: string;
}

export interface FeaturedRequest {
  serverName: string;
  url: string;
  contactEmail: string;
  tier: string;
  txHash: string;
  message: string;
  createdAt: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function addSubscriber(email: string): { ok: boolean; error?: string } {
  if (!EMAIL_RE.test(email)) return { ok: false, error: "Enter a valid email address." };
  const file = ensureFile("subscribers.json");
  const existing = readJson<Subscriber>(file);
  if (existing.some((s) => s.email.toLowerCase() === email.toLowerCase())) {
    return { ok: true };
  }
  appendJson<Subscriber>(file, { email, createdAt: new Date().toISOString() });
  return { ok: true };
}

const TIERS = ["featured-listing", "digest-sponsorship", "vendor-report"];

export function addFeaturedRequest(input: {
  serverName?: string;
  url?: string;
  contactEmail?: string;
  tier?: string;
  txHash?: string;
  message?: string;
}): { ok: boolean; error?: string } {
  const serverName = (input.serverName ?? "").trim();
  const contactEmail = (input.contactEmail ?? "").trim();
  const tier = (input.tier ?? "").trim();
  const url = (input.url ?? "").trim();
  if (serverName.length < 2) return { ok: false, error: "Tell us the name of your server or tool." };
  if (!EMAIL_RE.test(contactEmail)) return { ok: false, error: "Enter a valid contact email." };
  if (!TIERS.includes(tier)) return { ok: false, error: "Choose a placement option." };
  const file = ensureFile("feature-requests.json");
  appendJson<FeaturedRequest>(file, {
    serverName,
    url,
    contactEmail,
    tier,
    txHash: (input.txHash ?? "").trim().slice(0, 200),
    message: (input.message ?? "").trim().slice(0, 2000),
    createdAt: new Date().toISOString(),
  });
  return { ok: true };
}
