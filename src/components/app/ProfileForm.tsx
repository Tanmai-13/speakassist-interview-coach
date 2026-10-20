import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useProfile } from "@/lib/storage";
import { EMPTY_PROFILE, type Profile } from "@/lib/types";

const FIELDS: { key: keyof Profile; label: string; multi?: boolean; placeholder?: string }[] = [
  { key: "fullName", label: "Full name" },
  { key: "college", label: "College name" },
  { key: "degree", label: "Degree and specialization" },
  { key: "graduationYear", label: "Graduation year" },
  { key: "skills", label: "Technical skills", multi: true },
  { key: "projects", label: "Projects and descriptions", multi: true, placeholder: "Only add projects you actually built" },
  { key: "certifications", label: "Certifications", multi: true },
  { key: "internships", label: "Internship experience", multi: true },
  { key: "careerGoal", label: "Career goal" },
  { key: "additionalInfo", label: "Additional information", multi: true },
];

export function ProfileForm() {
  const { profile, setProfile, clear, loaded } = useProfile();
  const [draft, setDraft] = useState<Profile>(profile);
  const [editing, setEditing] = useState(false);
  useEffect(() => { if (loaded && !editing) setDraft(profile); }, [profile, loaded, editing]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(draft);
    setEditing(false);
    toast.success("Profile saved on this device");
  };

  return (
    <form onSubmit={save} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.key} className={f.multi ? "space-y-1.5 sm:col-span-2" : "space-y-1.5"}>
            <Label htmlFor={f.key}>{f.label}</Label>
            {f.multi ? (
              <Textarea id={f.key} disabled={!editing} value={draft[f.key]} placeholder={f.placeholder}
                onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} className="min-h-20 text-base" />
            ) : (
              <Input id={f.key} disabled={!editing} value={draft[f.key]}
                onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} className="h-11 text-base" />
            )}
          </div>
        ))}
        <div className="space-y-1.5">
          <Label htmlFor="answerLength">Preferred answer length</Label>
          <select id="answerLength" disabled={!editing} value={draft.answerLength}
            onChange={(e) => setDraft({ ...draft, answerLength: e.target.value as Profile["answerLength"] })}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-base disabled:opacity-50">
            <option value="short">Short (2–3 sentences)</option>
            <option value="medium">Medium (3–4 sentences)</option>
            <option value="detailed">Detailed (4–5 sentences)</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {editing ? (
          <>
            <Button type="submit" size="lg" className="bg-gradient-primary">Save Profile</Button>
            <Button type="button" size="lg" variant="secondary" onClick={() => { setDraft(profile); setEditing(false); }}>Cancel</Button>
          </>
        ) : (
          <Button type="button" size="lg" onClick={() => setEditing(true)}>Edit Profile</Button>
        )}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button type="button" size="lg" variant="outline" className="text-destructive">Clear Profile</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Clear your profile?</AlertDialogTitle>
              <AlertDialogDescription>All profile fields on this device will be emptied. This cannot be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => { clear(); setProfile(EMPTY_PROFILE); setDraft(EMPTY_PROFILE); toast("Profile cleared"); }}>
                Clear
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </form>
  );
}
