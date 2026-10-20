import { useEffect, useState } from "react";
import { Copy, Pencil, RefreshCw, Save, ArrowRight, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Panel, TeluguMeaning, Notice } from "./common";
import type { AnswerResult } from "@/lib/types";

export async function copyText(t: string) {
  try {
    await navigator.clipboard.writeText(t);
    toast.success("Answer copied");
  } catch {
    toast.error("Could not copy. Please select and copy the text manually.");
  }
}

interface Props {
  question: string;
  result: AnswerResult;
  isDemo: boolean;
  regenerating: boolean;
  onRegenerate: () => void;
  onSave: (answer: string) => void;
  onNext: () => void;
  onFollowUp: (q: string) => void;
}

export function AnswerCard({ question, result, isDemo, regenerating, onRegenerate, onSave, onNext, onFollowUp }: Props) {
  const [answer, setAnswer] = useState(result.english_answer);
  const [editing, setEditing] = useState(false);
  useEffect(() => { setAnswer(result.english_answer); setEditing(false); }, [result]);
  const edited = answer !== result.english_answer;

  return (
    <div className="space-y-4">
      {isDemo && <Notice kind="warning"><b>Demo mode:</b> this is a local sample answer, not a cloud AI response.</Notice>}
      <Panel title="A · Detected question" action={<span className="rounded-full bg-muted px-2.5 py-0.5 text-xs">{result.question_category}</span>}>
        <p className="font-display text-xl font-semibold">{question}</p>
      </Panel>
      <TeluguMeaning title="B · Telugu meaning" text={result.question_meaning_telugu} />
      <Panel title="C · Suggested answer — simple English" className="shadow-glow">
        {editing ? (
          <Textarea aria-label="Edit answer" value={answer} onChange={(e) => setAnswer(e.target.value)} className="min-h-40 text-lg leading-relaxed" />
        ) : (
          <p className="whitespace-pre-wrap text-xl leading-relaxed">{answer}</p>
        )}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <Button variant="secondary" onClick={() => copyText(answer)}><Copy /> Copy</Button>
          <Button variant="secondary" onClick={() => setEditing(!editing)}><Pencil /> {editing ? "Done" : "Edit"}</Button>
          <Button variant="secondary" onClick={onRegenerate} disabled={regenerating}>
            <RefreshCw className={regenerating ? "animate-spin" : ""} /> Another
          </Button>
          <Button className="bg-gradient-primary" onClick={() => { onSave(answer); setEditing(false); }}><Save /> Save</Button>
        </div>
      </Panel>
      <TeluguMeaning title={`D · Answer meaning — Roman Telugu${edited ? " (for original answer)" : ""}`} text={result.answer_meaning_telugu} />
      <Notice><span className="inline-flex items-center gap-1 font-semibold"><ShieldCheck className="size-4" /> Check before you speak:</span> make sure this answer matches your real experience. Replace any [placeholders] with true details.</Notice>
      {result.follow_up_questions.length > 0 && (
        <Panel title="Possible follow-up questions">
          <div className="flex flex-wrap gap-2">
            {result.follow_up_questions.map((q) => (
              <button key={q} onClick={() => onFollowUp(q)} className="rounded-full border border-border px-3 py-1.5 text-left text-sm hover:border-primary">{q}</button>
            ))}
          </div>
        </Panel>
      )}
      <Button size="lg" variant="outline" className="w-full" onClick={onNext}>Next Question <ArrowRight /></Button>
    </div>
  );
}
