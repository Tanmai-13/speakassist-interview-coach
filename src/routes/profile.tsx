import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Panel, PageTitle } from "@/components/app/common";
import { ProfileForm } from "@/components/app/ProfileForm";
import { clearAllData } from "@/lib/storage";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile — SpeakAssist AI" },
      { name: "description", content: "Save your education, skills and goals so answers use only your real details." },
      { property: "og:title", content: "My Profile — SpeakAssist AI" },
      { property: "og:description", content: "Your interview profile, saved only on your device." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <div className="space-y-5">
      <PageTitle title="My Profile" subtitle="Answers use only the details you enter here. Never add experience you don't have." />
      <Panel><ProfileForm /></Panel>
      <Panel title="Privacy">
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Your profile and saved answers are stored only in this browser.</li>
          <li>Profile details are sent to the AI service only when you tap Generate Answer.</li>
          <li>Cloud AI processing sends your question and profile to the AI provider to create the answer.</li>
          <li>No trackers or analytics are used.</li>
        </ul>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="mt-4">Delete all local data</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete all data?</AlertDialogTitle>
              <AlertDialogDescription>This removes your profile, saved answers, and practice progress from this device.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => { clearAllData(); toast("All local data deleted"); }}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Panel>
    </div>
  );
}
