import type { Category, RadarServer } from "./servers-data-a";
import { serversA } from "./servers-data-a";
import { serversB } from "./servers-data-b";

export type { Category, RadarServer };

export const SERVERS: RadarServer[] = [...serversA, ...serversB].sort((a, b) =>
  a.name.localeCompare(b.name),
);

export const CATEGORIES: { id: Category; label: string; blurb: string }[] = [
  { id: "store-management", label: "Store Management", blurb: "Agents that operate your store: products, orders, storefronts." },
  { id: "shopping-agents", label: "Shopping Agents", blurb: "Servers shopper-side agents use to find and buy products." },
  { id: "payments", label: "Payments", blurb: "Payments, checkout and agentic settlement." },
  { id: "email-messaging", label: "Email & Messaging", blurb: "Email, SMS and customer messaging tools." },
  { id: "support", label: "Support", blurb: "Helpdesks, voice agents and support automation." },
  { id: "ads-marketing", label: "Ads & Marketing", blurb: "Ad platforms and campaign agents." },
  { id: "analytics-profit", label: "Analytics & Profit", blurb: "Revenue, profit, cohorts and CRO data for agents." },
  { id: "search-merch", label: "Search & Merch", blurb: "Site search, merchandising and personalization." },
  { id: "seo-ai-visibility", label: "SEO & AI Visibility", blurb: "How visible your store is to AI answers and agents." },
  { id: "product-price-data", label: "Product & Price Data", blurb: "Catalogs, market data and price feeds for agents." },
  { id: "media-content", label: "Media & Content", blurb: "Product photos, video and content generation." },
  { id: "developer-tools", label: "Developer Tools", blurb: "Docs, schemas and build tooling for developers." },
];

export const AUDIENCES: Record<RadarServer["audience"], string> = {
  "store-team": "Store team",
  shoppers: "Shoppers",
  developers: "Developers",
};

export const CAN_WRITE_LABEL: Record<RadarServer["canWrite"], string> = {
  yes: "Can change data",
  no: "Read-only",
  partial: "Scoped writes",
  unknown: "Writes not stated",
};

export function getServersByCategory(): { id: Category; label: string; blurb: string; servers: RadarServer[] }[] {
  return CATEGORIES.map((c) => ({
    ...c,
    servers: SERVERS.filter((s) => s.category === c.id),
  })).filter((c) => c.servers.length > 0);
}

export function getServer(slug: string): RadarServer | undefined {
  return SERVERS.find((s) => s.slug === slug);
}

export function getCategory(id: Category) {
  return CATEGORIES.find((c) => c.id === id);
}

export function getX402Servers(): RadarServer[] {
  return SERVERS.filter((s) => s.x402);
}

export function getEditorsPicks(): RadarServer[] {
  return SERVERS.filter((s) => s.editorsPick);
}

export function getStats() {
  return {
    tracked: 1522, // e-commerce servers in the official MCP registry, 2026-12-09
    curated: SERVERS.length,
    categories: CATEGORIES.length,
    shopifyTagged: 332, // registry servers tagged Shopify, 2026-12-09
    payments: 167, // registry servers tagged payments, 2026-12-09
    lastUpdated: "2026-12-27",
  };
}

export function getSourceLink(server: RadarServer): { label: string; url: string } {
  if (server.verifiedVia === "Loop Voice guide") {
    return { label: "Loop Voice ecommerce MCP guide", url: "https://loopvoice.ai/blog/mcp-servers-for-ecommerce" };
  }
  return { label: "Hello Retail open index", url: "https://helloretail.com/en/mcp/ecommerce-mcp-servers" };
}
