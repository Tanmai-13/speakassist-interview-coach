import { useCallback, useEffect, useState } from "react";
import { SAMPLE_PROFILE, type Profile, type SavedAnswer } from "./types";

// All user data lives in this browser only. API keys are never stored here.
const KEYS = {
  profile: "speakassist.profile",
  saved: "speakassist.saved",
  practiced: "speakassist.practiced",
} as const;

const EVENT = "speakassist-storage";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent(EVENT, { detail: key }));
}

function useStored<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(fallback);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const sync = () => setValue(read(key, fallback));
    sync();
    setLoaded(true);
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const save = useCallback((v: T) => write(key, v), [key]);
  return [value, save, loaded] as const;
}

export function useProfile() {
  const [profile, setProfile, loaded] = useStored<Profile>(KEYS.profile, SAMPLE_PROFILE);
  const clear = () => {
    localStorage.removeItem(KEYS.profile);
    window.dispatchEvent(new CustomEvent(EVENT));
  };
  return { profile, setProfile, clear, loaded };
}

export function useSavedAnswers() {
  const [saved, setSaved, loaded] = useStored<SavedAnswer[]>(KEYS.saved, []);
  const add = (a: Omit<SavedAnswer, "id" | "savedAt">) =>
    setSaved([{ ...a, id: crypto.randomUUID(), savedAt: Date.now() }, ...read(KEYS.saved, [])]);
  const update = (id: string, answer: string) =>
    setSaved(read<SavedAnswer[]>(KEYS.saved, []).map((s) => (s.id === id ? { ...s, answer } : s)));
  const remove = (id: string) =>
    setSaved(read<SavedAnswer[]>(KEYS.saved, []).filter((s) => s.id !== id));
  return { saved, add, update, remove, loaded };
}

export function usePracticed() {
  const [practiced, setPracticed] = useStored<string[]>(KEYS.practiced, []);
  const toggle = (id: string) => {
    const cur = read<string[]>(KEYS.practiced, []);
    setPracticed(cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
  };
  const reset = () => setPracticed([]);
  return { practiced, toggle, reset };
}

export function clearAllData() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function useOnline() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const u = () => setOnline(navigator.onLine);
    u();
    window.addEventListener("online", u);
    window.addEventListener("offline", u);
    return () => {
      window.removeEventListener("online", u);
      window.removeEventListener("offline", u);
    };
  }, []);
  return online;
}
