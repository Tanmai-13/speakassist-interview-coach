import { useEffect, useState } from "react";
import { Check, ArrowRight, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel, TeluguMeaning } from "./common";
import type { PracticeQuestion } from "@/lib/questions";

export function PracticeCard({ q, practiced, onToggle, onNext }: { q: PracticeQuestion; practiced: boolean; onToggle: () => void; onNext: () => void }) {
  const [show, setShow] = useState({ meaning: false, answer: false, answerMeaning: false });
  useEffect(() => setShow({ meaning: false, answer: false, answerMeaning: false }), [q.id]);
  const toggle = (k: keyof typeof show) => setShow((s) => ({ ...s, [k]: !s[k] }));

  return (
    <div className="space-y-4">
      <Panel title={q.category} className="shadow-glow">
        <p className="font-display text-2xl font-semibold">{q.question}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <Button variant="secondary" aria-pressed={show.meaning} onClick={() => toggle("meaning")}><Eye /> {show.meaning ? "Hide" : "Show"} Telugu Meaning</Button>
          <Button variant="secondary" aria-pressed={show.answer} onClick={() => toggle("answer")}><Eye /> {show.answer ? "Hide" : "Reveal"} Sample Answer</Button>
          <Button variant="secondary" aria-pressed={show.answerMeaning} onClick={() => toggle("answerMeaning")}><Eye /> {show.answerMeaning ? "Hide" : "Reveal"} Answer Meaning</Button>
        </div>
      </Panel>
      {show.meaning && <TeluguMeaning title="Telugu meaning" text={q.meaning} />}
      {show.answer && (
        <Panel title="Sample answer">
          <p className="text-xl leading-relaxed">{q.answer}</p>
          <p className="mt-2 text-xs text-muted-foreground">Generic sample — replace [brackets] with your own true details.</p>
        </Panel>
      )}
      {show.answerMeaning && <TeluguMeaning title="Answer meaning — Roman Telugu" text={q.answerMeaning} />}
      <div className="grid grid-cols-2 gap-2">
        <Button size="lg" variant={practiced ? "default" : "outline"} onClick={onToggle} className={practiced ? "bg-success text-primary-foreground hover:bg-success/90" : ""}>
          <Check /> {practiced ? "Practiced" : "Mark as Practiced"}
        </Button>
        <Button size="lg" className="bg-gradient-primary" onClick={onNext}>Next Question <ArrowRight /></Button>
      </div>
    </div>
  );
}
