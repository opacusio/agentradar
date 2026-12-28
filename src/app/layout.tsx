import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://agentradar.tech"),
  title: {
    default: "AgentRadar — MCP servers & AI agents for e-commerce",
    template: "%s · AgentRadar",
  },
  description:
    "The independent, verified directory of MCP servers and AI agents for e-commerce. 1,522 servers tracked in the official registry, curated weekly.",
  keywords: [
    "MCP servers",
    "AI agents",
    "ecommerce",
    "Shopify",
    "agent commerce",
    "Model Context Protocol",
    "directory",
  ],
  openGraph: {
    title: "AgentRadar — MCP servers & AI agents for e-commerce",
    description:
      "The independent, verified directory of MCP servers and AI agents for e-commerce. Curated weekly.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
