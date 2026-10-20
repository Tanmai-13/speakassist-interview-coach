import { Link } from "@tanstack/react-router";
import { Home, MessageSquareText, GraduationCap, User, Bookmark } from "lucide-react";
import { useOnline } from "@/lib/storage";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/assistant", label: "Assistant", icon: MessageSquareText },
  { to: "/practice", label: "Practice", icon: GraduationCap },
  { to: "/saved", label: "Saved", icon: Bookmark },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function TopBar() {
  const online = useOnline();
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid size-8 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">S</span>
          SpeakAssist <span className="text-primary">AI</span>
        </Link>
        <nav className="hidden gap-1 md:flex" aria-label="Main">
          {items.map((i) => (
            <Link key={i.to} to={i.to} activeOptions={{ exact: i.to === "/" }}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
              activeProps={{ className: "rounded-lg px-3 py-2 text-sm bg-accent text-accent-foreground" }}>
              {i.label}
            </Link>
          ))}
        </nav>
        <span role="status" className={`flex items-center gap-1.5 text-xs ${online ? "text-success" : "text-warning"}`}>
          <span className={`size-2 rounded-full ${online ? "bg-success" : "bg-warning"}`} />
          {online ? "Online" : "Offline"}
        </span>
      </div>
    </header>
  );
}

export function BottomNav() {
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5">
        {items.map((i) => (
          <Link key={i.to} to={i.to} activeOptions={{ exact: i.to === "/" }}
            className="flex flex-col items-center gap-1 py-2.5 text-[11px] text-muted-foreground"
            activeProps={{ className: "flex flex-col items-center gap-1 py-2.5 text-[11px] text-primary" }}>
            <i.icon className="size-5" aria-hidden />
            {i.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
