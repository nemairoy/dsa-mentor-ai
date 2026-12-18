"use client";

import { useState } from "react";
import { Languages } from "lucide-react";

const prompts = {
  en: ["English", "Check your understanding", "Pause one step before the end. What happens next, and why?", "Show the last step", "Explain the rule in your own words, then try a different input."],
  bn: ["বাংলা", "নিজেকে যাচাই করো", "শেষ ধাপের আগে থামো। এরপর কী হবে আর কেন হবে?", "শেষ ধাপ দেখো", "নিজের ভাষায় নিয়মটা বোঝাও। তারপর অন্য ইনপুট দিয়ে চেষ্টা করো।"],
  hi: ["हिन्दी", "अपनी समझ जाँचें", "अंतिम चरण से पहले रुकें। आगे क्या होगा और क्यों?", "अंतिम चरण देखें", "नियम को अपने शब्दों में समझाएँ और फिर दूसरे इनपुट पर आज़माएँ।"],
};

export function LessonExampleCard({ title, idea, before, answer }: { title: string; idea: string; before: string; answer: string }) {
  const [language, setLanguage] = useState<keyof typeof prompts>("en");
  const [, heading, question, reveal, followUp] = prompts[language];
  return (
    <section id="quiz" className="scroll-mt-24 rounded-2xl border border-primary/25 bg-accent p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold" lang={language}>{heading}</h2>
        <label className="flex items-center gap-2 text-sm">
          <Languages size={16} />
          <select className="rounded-lg border border-border bg-card px-2 py-1.5" aria-label="Study prompt language"
            value={language} onChange={(event) => setLanguage(event.target.value as keyof typeof prompts)}>
            {Object.entries(prompts).map(([key, [name]]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-4 text-sm font-semibold" lang={language}>{question}</p>
      <p className="mt-2 text-sm leading-6">{before}</p>
      <details className="mt-4 rounded-xl border border-border bg-card p-4 text-sm">
        <summary className="cursor-pointer font-semibold text-primary" lang={language}>{reveal}</summary>
        <p className="mt-3 leading-6">{answer}</p>
        <p className="mt-2 leading-6"><strong>{title}</strong> · {idea}</p>
      </details>
      <p className="mt-3 text-sm leading-6" lang={language}>{followUp}</p>
    </section>
  );
}
