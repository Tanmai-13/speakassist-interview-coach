import { useEffect, useState } from "react";
import type { AnswerResult, Profile } from "./types";

/** "unknown" while checking; "ready" when the server has an AI key; "demo" otherwise. */
export function useAiStatus() {
  const [status, setStatus] = useState<"unknown" | "ready" | "demo">("unknown");
  useEffect(() => {
    fetch("/api/generate-answer")
      .then((r) => r.json())
      .then((d) => setStatus(d.configured ? "ready" : "demo"))
      .catch(() => setStatus("demo"));
  }, []);
  return status;
}

function isValid(r: unknown): r is AnswerResult {
  const o = r as AnswerResult;
  return !!o && typeof o.english_answer === "string" && o.english_answer.length > 0 &&
    typeof o.question_meaning_telugu === "string" && typeof o.answer_meaning_telugu === "string";
}

export async function generateAnswer(question: string, profile: Profile, signal?: AbortSignal): Promise<AnswerResult> {
  const { answerLength, ...rest } = profile;
  const res = await fetch("/api/generate-answer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, profile: rest, answerLength, language: "Roman Telugu" }),
    signal: signal ?? null,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error ?? "Something went wrong. Please try again.");
  if (!isValid(data)) throw new Error("The AI returned an invalid answer. Please try again.");
  return { ...data, follow_up_questions: Array.isArray(data.follow_up_questions) ? data.follow_up_questions : [] };
}
