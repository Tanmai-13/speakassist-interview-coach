import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageSquareText, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel, EmptyState, Notice } from "@/components/app/common";
import { useOnline, useProfile, useSavedAnswers } from "@/lib/storage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SpeakAssist AI — Interview Assistant in Simple English & Roman Telugu" },
      { name: "description", content: "Understand interview questions in Roman Telugu, get short English answers from your profile, and practice." },
      { property: "og:title", content: "SpeakAssist AI — Interview Assistant" },
      { property: "og:description", content: "Understand the Question. Find Your Answer. Speak with Confidence." },
    ],
  }),
  component: Home,
});

function Home() {
  const { profile } = useProfile();
  const { saved } = useSavedAnswers();
  const online = useOnline();
  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-border bg-card p-6 shadow-glow sm:p-8">
        <p className="text-sm text-primary">Welcome{profile.fullName ? `, ${profile.fullName}` : ""} 👋</p>
        <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
          Understand the Question. <span className="text-primary">Find Your Answer.</span> Speak with Confidence.
        </h1>
        <p className="mt-3 text-muted-foreground">Type an interview question, see its meaning in Roman Telugu, and read a short English answer built from your profile.</p>
        <div className="mt-6 grid gap-3 sm:flex">
          <Button asChild size="lg" className="h-12 bg-gradient-primary text-base">
            <Link to="/assistant"><MessageSquareText /> Start Assistant</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="h-12 text-base">
            <Link to="/practice"><GraduationCap /> Practice Interview</Link>
          </Button>
        </div>
      </section>

      {!online && <Notice kind="offline">You are offline. Profile, saved answers and practice still work. New AI answers need internet.</Notice>}

      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="My Profile" action={<Link to="/profile" className="text-sm text-primary">Edit</Link>}>
          <p className="font-display text-lg font-semibold">{profile.fullName || "No name added"}</p>
          <p className="text-sm text-muted-foreground">{profile.degree || "Add your degree"}</p>
          <p className="text-sm text-muted-foreground">{profile.college}</p>
          {profile.careerGoal && <p className="mt-2 text-sm">Goal: <span className="text-primary">{profile.careerGoal}</span></p>}
        </Panel>

        <Panel title="Recently saved" action={<Link to="/saved" className="text-sm text-primary">View all</Link>}>
          {saved.length === 0 ? (
            <EmptyState title="No saved answers yet">Generate an answer and tap Save.</EmptyState>
          ) : (
            <ul className="space-y-2">
              {saved.slice(0, 3).map((s) => (
                <li key={s.id}>
                  <Link to="/saved" className="flex items-center justify-between gap-2 rounded-xl bg-muted p-3 hover:bg-secondary">
                    <span className="line-clamp-1">{s.question}</span>
                    <ArrowRight className="size-4 shrink-0 text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
