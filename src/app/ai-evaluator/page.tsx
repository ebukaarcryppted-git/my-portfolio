import type { Metadata } from "next";
import { AiEvaluatorPortfolioView } from "@/components/AiEvaluatorPortfolioView";

export const metadata: Metadata = {
  title:
    "ebukaar — AI Trainer & Evaluator | Contra Network & AI Agent Tester",
  description:
    "AI Trainer & Output Evaluator portfolio of ebukaar (Ebuka Chinemerem): training AI systems and evaluating LLM outputs for Contra Network, autonomous agent testing, red teaming, and QA harnesses.",
};

export default function AiEvaluatorPage() {
  return <AiEvaluatorPortfolioView />;
}
