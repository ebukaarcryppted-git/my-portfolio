import type { Metadata } from "next";
import { Web3PortfolioView } from "@/components/Web3PortfolioView";

export const metadata: Metadata = {
  title:
    "ebukaar (Web3) — Business Development, Collaboration & Partnership Manager",
  description:
    "Web3 portfolio of ebukaar: Business Development, Collaboration and Partnership Manager across Insightblitz Network, TNC ALPHA, 1MINUTEWEB3, and more.",
};

export default function Web3Page() {
  return <Web3PortfolioView />;
}
