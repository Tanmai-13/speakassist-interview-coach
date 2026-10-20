import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Copy, Pencil, Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { PageTitle, EmptyState, Panel } from "@/components/app/common";
import { copyText } from "@/components/app/AnswerCard";
import { useSavedAnswers } from "@/lib/storage";
import type { SavedAnswer } from "@/lib/types";

export const Route = createFileRoute("/saved")({
  head: () => ({
    meta: [
      { title: "Saved Answers — SpeakAssist AI" },
      { name: "description", content: "Search, edit and copy your saved interview answers." },
      { property: "og:title", content: "Saved Answers — SpeakAssist AI" },
      { property: "og:description", content: "Your saved interview answers, available offline." },
    ],
  }),
  component: Saved,
});

function Saved() {
  const { saved, update, remove } = useSavedAnswers();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(saved.map((s) => s.category)))];
  const q = query.toLowerCase();
  const list = saved.filter((s) => (cat === "All" || s.category === cat) &&
    (!q || s.question.toLowerCase().includes(q) || s.answer.toLowerCase().includes(q)));

  return (
    <div className="space-y-5">
      <PageTitle title="Saved Answers" subtitle="Stored on this device and available offline." />
      <div className="grid gap-2 sm:grid-cols-[1fr_220px]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input aria-label="Search saved answers" placeholder="Search questions or answers…" value={query} onChange={(e) => setQuery(e.target.value)} className="h-11 pl-9 text-base" />
        </div>
        <select aria-label="Filter by category" value={cat} onChange={(e) => setCat(e.target.value)} className="h-11 rounded-md border border-input bg-background px-3">
          {cats.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {saved.length === 0 ? (
        <EmptyState title="No saved answers yet"><Link to="/assistant" className="text-primary">Open the Assistant</Link> and save an answer.</EmptyState>
      ) : list.length === 0 ? (
        <EmptyState title="No matches">Try a different search or category.</EmptyState>
      ) : (
        <ul className="space-y-3">{list.map((s) => <SavedItem key={s.id} item={s} onUpdate={update} onDelete={remove} />)}</ul>
      )}
    </div>
  );
}

function SavedItem({ item, onUpdate, onDelete }: { item: SavedAnswer; onUpdate: (id: string, a: string) => void; onDelete: (id: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(item.answer);
  return (
    <li>
      <Panel title={item.category}>
        <p className="font-display text-lg font-semibold">{item.question}</p>
        <p className="mt-1 text-sm text-accent-foreground">{item.questionMeaning}</p>
        {editing ? (
          <Textarea aria-label="Edit saved answer" value={draft} onChange={(e) => setDraft(e.target.value)} className="mt-3 min-h-32 text-base" />
        ) : (
          <p className="mt-3 whitespace-pre-wrap text-lg leading-relaxed">{item.answer}</p>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          {editing ? (
            <>
              <Button size="sm" onClick={() => { onUpdate(item.id, draft); setEditing(false); toast.success("Answer updated"); }}>Save</Button>
              <Button size="sm" variant="secondary" onClick={() => { setDraft(item.answer); setEditing(false); }}>Cancel</Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="secondary" onClick={() => copyText(item.answer)}><Copy /> Copy</Button>
              <Button size="sm" variant="secondary" onClick={() => setEditing(true)}><Pencil /> Edit</Button>
              <AlertDialog>
                <AlertDialogTrigger asChild><Button size="sm" variant="outline" className="text-destructive"><Trash2 /> Delete</Button></AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete this answer?</AlertDialogTitle>
                    <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDelete(item.id)}>Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </>
          )}
        </div>
      </Panel>
    </li>
  );
}
