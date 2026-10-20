import { useRef, useState } from "react";

// Browser speech recognition for dictating a question. Only starts on explicit tap; single utterance.
type SR = { lang: string; interimResults: boolean; continuous: boolean; start: () => void; stop: () => void;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onerror: (e: { error: string }) => void; onend: () => void };

export function useDictation(onText: (t: string) => void) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<SR | null>(null);

  const start = () => {
    setError(null);
    const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) {
      setError("Speech input is not supported in this browser. Please type the question instead (Chrome on Android works best).");
      return;
    }
    const rec = new Ctor();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e) => onText(Array.from(e.results).map((r) => r[0]?.transcript ?? "").join(" "));
    rec.onerror = (e) =>
      setError(e.error === "not-allowed" ? "Microphone permission was denied. You can type the question instead." : "Could not hear clearly. Please try again or type the question.");
    rec.onend = () => setListening(false);
    ref.current = rec;
    rec.start();
    setListening(true);
  };
  const stop = () => ref.current?.stop();
  return { listening, error, start, stop };
}
