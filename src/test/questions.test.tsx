import { describe, it, expect } from "vitest";
import { demoAnswer, PRACTICE_QUESTIONS } from "@/lib/questions";
import { SAMPLE_PROFILE, EMPTY_PROFILE } from "@/lib/types";

describe("practice questions", () => {
  it("has at least 20 questions", () => expect(PRACTICE_QUESTIONS.length).toBeGreaterThanOrEqual(20));
});

describe("demoAnswer", () => {
  it("builds 'Tell me about yourself' from the profile", () => {
    const r = demoAnswer("Tell me about yourself", SAMPLE_PROFILE)!;
    expect(r.english_answer).toContain("Tanmai");
    expect(r.english_answer).toContain("2028");
  });
  it("does not invent projects or internships", () => {
    const r = demoAnswer("Tell me about yourself", SAMPLE_PROFILE)!;
    expect(r.english_answer.toLowerCase()).not.toContain("internship");
    expect(r.english_answer.toLowerCase()).not.toContain("project");
  });
  it("does not include a name when the profile is empty", () => {
    expect(demoAnswer("Tell me about yourself", EMPTY_PROFILE)!.english_answer).not.toContain("My name is");
  });
  it("returns null for unsupported questions", () => {
    expect(demoAnswer("Explain quantum tunnelling in Kubernetes", SAMPLE_PROFILE)).toBeNull();
  });
});
