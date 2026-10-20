import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/app/common";
import { PracticeCard } from "@/components/app/PracticeCard";
import { CATEGORIES, PRACTICE_QUESTIONS } from "@/lib/questions";
import { usePracticed } from "@/lib/storage";

export const Route = createFileRoute("/practice")({
  head: () => ({
    meta: [
      { title: "Practice Mode — SpeakAssist AI" },
      { name: "description", content: "Practice common HR and technical interview questions with Roman Telugu meanings." },
      { property: "og:title", content: "Practice Mode — SpeakAssist AI" },
      { property: "og:description", content: "HR, Python, JavaScript, React, SQL and more — practice offline." },
    ],
  }),
  component: Practice,
});

function Practice() {
  const [cat, setCat] = useState<string>("All");
  const [idx, setIdx] = useState(0);
  const { practiced, toggle, reset } = usePracticed();
  const list = useMemo(() => (cat === "All" ? PRACTICE_QUESTIONS : PRACTICE_QUESTIONS.filter((q) => q.category === cat)), [cat]);
  const q = list[idx % list.length]!;
  const done = PRACTICE_QUESTIONS.filter((p) => practiced.includes(p.id)).length;

  return (
    <div className="space-y-5">
      <PageTitle title="Practice Mode" subtitle="Read, understand, and practice speaking your answer out loud." />
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="mb-2 flex justify-between text-sm">
          <span>Progress</span>
          <span className="text-primary">{done} / {PRACTICE_QUESTIONS.length} practiced</span>
        </div>
        <Progress value={(done / PRACTICE_QUESTIONS.length) * 100} aria-label="Practice progress" />
        {done > 0 && <Button variant="link" size="sm" className="mt-1 h-auto px-0 text-muted-foreground" onClick={reset}>Reset progress</Button>}
      </div>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="tablist" aria-label="Categories">
        {["All", ...CATEGORIES].map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => { setCat(c); setIdx(0); }}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>
            {c}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">Question {(idx % list.length) + 1} of {list.length}</p>
      <PracticeCard q={q} practiced={practiced.includes(q.id)} onToggle={() => toggle(q.id)} onNext={() => setIdx((i) => (i + 1) % list.length)} />
    </div>
  );
}
