import { memo } from "react";
import { Moon, Sun, X } from "lucide-react";
import Button from "../ui/Button";
import ClearChatButton from "./ClearChatButton";
import KodeeAvatar from "./KodeeAvatar";

function ChatHeader({ onClear, onClose, onToggleTheme, theme }) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/90">
      <div className="flex items-center gap-3">
        <KodeeAvatar className="h-10 w-10" />
        <div>
          <h1 className="text-sm font-semibold text-slate-950 dark:text-white">Kodee</h1>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            AI support assistant
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <ClearChatButton onClear={onClear} />
        <Button
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          onClick={onToggleTheme}
          size="icon"
          title="Toggle theme"
          variant="ghost"
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </Button>
        <Button aria-label="Close Kodee" onClick={onClose} size="icon" title="Close" variant="ghost">
          <X size={18} aria-hidden="true" />
        </Button>
      </div>
    </header>
  );
}

export default memo(ChatHeader);
