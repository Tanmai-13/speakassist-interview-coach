import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { PageTitle, Loading, Notice } from "@/components/app/common";
import { QuestionInput } from "@/components/app/QuestionInput";
import { AnswerCard } from "@/components/app/AnswerCard";
import { useOnline, useProfile, useSavedAnswers } from "@/lib/storage";
import { useAiStatus, generateAnswer } from "@/lib/ai-client";
import { demoAnswer, SAMPLE_QUESTIONS } from "@/lib/questions";
import type { AnswerResult } from "@/lib/types";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "Interview Assistant — SpeakAssist AI" },
      { name: "description", content: "Enter an interview question to get its Roman Telugu meaning and a short English answer." },
      { property: "og:title", content: "Interview Assistant — SpeakAssist AI" },
      { property: "og:description", content: "Question meaning in Roman Telugu plus a simple English answer." },
    ],
  }),
  component: Assistant,
});

function Assistant() {
  const { profile } = useProfile();
  const { add } = useSavedAnswers();
  const online = useOnline();
  const aiStatus = useAiStatus();
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("");
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (q: string) => {
    const text = q.trim();
    if (text.length < 3) { setError("Please enter an interview question first."); return; }
    setError(null);
    const useCloud = aiStatus === "ready" && online;
    if (!useCloud) {
      const local = demoAnswer(text, profile);
      if (!local) {
        setError(!online
          ? "You are offline. New AI answers need internet. Try a common question like “Tell me about yourself”, or use Practice mode."
          : "Demo mode: no AI key is configured, and there is no local sample for this question. Try a sample question.");
        return;
      }
      setAsked(text); setResult(local); setIsDemo(true);
      return;
    }
    setLoading(true);
    try {
      const r = await generateAnswer(text, profile);
      setAsked(text); setResult(r); setIsDemo(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const sample = () => {
    const q = SAMPLE_QUESTIONS[Math.floor(Math.random() * SAMPLE_QUESTIONS.length)] ?? "Tell me about yourself.";
    setQuestion(q);
  };

  return (
    <div className="space-y-5">
      <PageTitle title="Interview Assistant" subtitle="You read the answer and speak it yourself." />
      {aiStatus === "demo" && <Notice kind="warning"><b>Demo mode.</b> No AI key is configured on the server, so only local sample answers for common questions are available.</Notice>}
      {aiStatus === "ready" && !online && <Notice kind="offline">Offline — cloud AI is unavailable. Local sample answers still work for common questions.</Notice>}
      {aiStatus === "ready" && online && <p className="text-xs text-muted-foreground">When you tap Generate, your question and profile details are sent to the AI service to create the answer.</p>}

      <QuestionInput ref={inputRef} value={question} onChange={setQuestion} onSubmit={() => run(question)}
        onSample={sample} loading={loading} error={error} />

      {loading && <Loading label="Understanding the question and writing your answer…" />}
      {result && !loading && (
        <AnswerCard
          question={asked}
          result={result}
          isDemo={isDemo}
          regenerating={loading}
          onRegenerate={() => run(asked)}
          onSave={(answer) => {
            add({ question: asked, category: result.question_category, answer,
              questionMeaning: result.question_meaning_telugu, answerMeaning: result.answer_meaning_telugu });
            toast.success("Answer saved");
          }}
          onNext={() => { setResult(null); setQuestion(""); setError(null); inputRef.current?.focus(); window.scrollTo({ top: 0 }); }}
          onFollowUp={(q) => { setQuestion(q); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        />
      )}
    </div>
  );
}
