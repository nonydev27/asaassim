import { profile } from "@/data/profile";
import TerminalLine from "./TerminalLine";

// A decorative terminal window that introduces Elizabeth "hacker style".
export default function TerminalCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">elizabeth@kali: ~/about</span>
      </div>

      <div className="space-y-4 p-5 font-mono text-sm leading-relaxed">
        <TerminalLine command="whoami" output={profile.name} />
        <TerminalLine command="cat role.txt" output={`${profile.role} @ ${profile.company}`} />
        <TerminalLine command="ls ./community" output={profile.headline.join("  ")} />
        <TerminalLine command="cat location.txt" output={profile.location} />
        <p>
          <span className="text-leaf">$</span> <span className="cursor">▋</span>
        </p>
      </div>
    </div>
  );
}
