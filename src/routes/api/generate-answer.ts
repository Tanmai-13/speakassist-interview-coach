import { createFileRoute } from "@tanstack/react-router";
import { createOpenAI } from "@ai-sdk/openai";
import { streamText, Output, NoObjectGeneratedError } from "ai";
import { z } from "zod";
import { createLovableAiGatewayRunIdFetch } from "@/server/ai/run-id";

const SYSTEM = `You are SpeakAssist AI, a friendly interview preparation assistant. Understand the interview question and generate an accurate, natural, short answer using only the user's profile and confirmed information. Use simple spoken English. Explain the question and answer in Roman Telugu. Never invent personal experience or qualifications. If profile information is missing, ask the user for it or provide an honest general answer. Return valid structured JSON.

Rules:
- Roman Telugu means Telugu written in English letters (e.g. "Mee gurinchi cheppandi").
- english_answer: 2-5 sentences (short = 2-3, medium = 3-4, detailed = 4-5).
- Never mention projects, internships, certifications, or achievements unless they appear in the profile. Use [placeholders] if needed.
- follow_up_questions: 2-3 likely next interview questions.`;

const InputSchema = z.object({
  question: z.string().trim().min(3).max(1000),
  profile: z.record(z.string(), z.string()).default({}),
  answerLength: z.enum(["short", "medium", "detailed"]).default("short"),
  language: z.string().default("Roman Telugu"),
});

const OutputSchema = z.object({
  question_category: z.string(),
  question_meaning_telugu: z.string(),
  english_answer: z.string(),
  answer_meaning_telugu: z.string(),
  follow_up_questions: z.array(z.string()),
});

const json = (body: unknown, status = 200) => Response.json(body, { status });

export const Route = createFileRoute("/api/generate-answer")({
  server: {
    handlers: {
      GET: async () => json({ configured: !!process.env['LOVABLE_API_KEY'] }),
      POST: async ({ request }) => {
        const apiKey = process.env['LOVABLE_API_KEY'];
        if (!apiKey) return json({ error: "AI is not configured on the server.", demo: true }, 503);

        let input: z.infer<typeof InputSchema>;
        try {
          input = InputSchema.parse(await request.json());
        } catch {
          return json({ error: "Please enter a valid interview question (at least 3 characters)." }, 400);
        }

        const profileText = Object.entries(input.profile)
          .filter(([, v]) => v && v.trim())
          .map(([k, v]) => `${k}: ${v}`)
          .join("\n");

        const runId = createLovableAiGatewayRunIdFetch();
        const provider = createOpenAI({
          baseURL: "https://ai.gateway.lovable.dev/v1",
          apiKey,
          headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
          fetch: runId.fetch,
        });

        try {
          const result = streamText({
            model: provider.responses("openai/gpt-6-astra"),
            instructions: SYSTEM,
            messages: [
              {
                role: "user",
                content: `Interview question: ${input.question}\nPreferred answer length: ${input.answerLength}\nExplanation language: ${input.language}\n\nUser profile (confirmed details only):\n${profileText || "(no profile details provided)"}`,
              },
            ],
            output: Output.object({ schema: OutputSchema }),
            abortSignal: request.signal,
            providerOptions: {
              openai: {
                forceReasoning: true,
                reasoningEffort: "low",
                reasoningSummary: "auto",
                store: false,
                include: ["reasoning.encrypted_content"],
              },
            },
          });
          const output = await result.output;
          return json(OutputSchema.parse(output));
        } catch (err) {
          if (request.signal.aborted) return json({ error: "Request cancelled." }, 499);
          if (NoObjectGeneratedError.isInstance(err))
            return json({ error: "The AI returned an invalid answer. Please try again." }, 502);
          const status = (err as { statusCode?: number })?.statusCode ?? 500;
          console.error(err);
          if (status === 429) return json({ error: "Too many requests. Please wait a moment and try again." }, 429);
          if (status === 402) return json({ error: "AI credits are used up for this workspace. Please add credits to continue." }, 402);
          if (status === 403) return json({ error: "AI access is currently blocked for this workspace." }, 403);
          return json({ error: "Could not generate an answer right now. Please try again." }, 502);
        }
      },
    },
  },
});
