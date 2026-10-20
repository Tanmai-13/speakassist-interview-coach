import { forwardRef } from "react";
import { Mic, MicOff, Sparkles, X, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useDictation } from "@/lib/speech";
import { Notice } from "./common";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  onSample: () => void;
  loading: boolean;
  error: string | null;
}

export const QuestionInput = forwardRef<HTMLTextAreaElement, Props>(function QuestionInput(
  { value, onChange, onSubmit, onSample, loading, error }, ref,
) {
  const dict = useDictation((t) => onChange(value ? `${value} ${t}` : t));
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-3 rounded-2xl border border-border bg-card p-4">
      <label htmlFor="question" className="text-xs font-semibold uppercase tracking-wider text-primary">Interview question</label>
      <div className="relative">
        <Textarea id="question" ref={ref} value={value} onChange={(e) => onChange(e.target.value)} maxLength={1000}
          placeholder="Enter the HR or technical interview question here…" className="min-h-32 pr-14 text-lg" />
        <Button type="button" size="icon" variant={dict.listening ? "destructive" : "secondary"}
          aria-label={dict.listening ? "Stop dictation" : "Dictate question"}
          onClick={dict.listening ? dict.stop : dict.start} className="absolute right-2 top-2 size-10 rounded-full">
          {dict.listening ? <MicOff /> : <Mic />}
        </Button>
      </div>
      {dict.listening && <p className="text-sm text-primary">Listening… speak the question once.</p>}
      {dict.error && <Notice kind="warning">{dict.error}</Notice>}
      {error && <Notice kind="error">{error}</Notice>}
      <div className="grid grid-cols-2 gap-2 sm:flex">
        <Button type="submit" size="lg" disabled={loading} className="col-span-2 h-12 bg-gradient-primary text-base sm:flex-1">
          <Sparkles /> {loading ? "Generating…" : "Generate Answer"}
        </Button>
        <Button type="button" variant="secondary" size="lg" onClick={onSample}><Shuffle /> Sample</Button>
        <Button type="button" variant="outline" size="lg" onClick={() => onChange("")}><X /> Clear</Button>
      </div>
    </form>
  );
});
