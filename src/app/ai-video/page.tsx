import type { Metadata } from "next";
import { AiVideoPortfolioView } from "@/components/AiVideoPortfolioView";

export const metadata: Metadata = {
  title: "ebukaar — AI Video Creator | GenAI Films & Commercials",
  description:
    "AI Video Creator portfolio of ebukaar: narrative AI short films, luxury brand commercials, one-take action sequences, and 4K generative video workflows.",
};

export default function AiVideoPage() {
  return <AiVideoPortfolioView />;
}
