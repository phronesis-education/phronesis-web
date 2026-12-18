import { ChevronDown } from "lucide-react";

/** 可展開的問答卡片：用原生 <details>，不需要 client JS */
export function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group rounded-xl border border-border bg-card">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-medium text-foreground transition hover:bg-cream/50">
        {question}
        <ChevronDown className="h-5 w-5 shrink-0 text-coffee transition group-open:rotate-180" />
      </summary>
      <div className="border-t border-border px-5 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground">
        {answer}
      </div>
    </details>
  );
}
