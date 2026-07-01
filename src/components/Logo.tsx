import { Link } from "@tanstack/react-router";
import logo from "../assets/ChatGPT Image Jul 1, 2026, 12_22_50 PM.png";

export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const text = variant === "dark" ? "text-white" : "text-foreground";
  const sub = variant === "dark" ? "text-white/70" : "text-muted-foreground";
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-slate-200 overflow-hidden">
        <img
          src={logo}
          alt="Amrit Solar Logo"
          className="h-12 w-12 object-contain"
        />
      </div>

      <div className="flex flex-col leading-tight">
        <span className={`text-lg font-bold ${text}`}>
          Amrit Solar
        </span>
        <span className={`text-sm ${sub}`}>
          Solutions
        </span>
      </div>
    </Link>
  );
}
