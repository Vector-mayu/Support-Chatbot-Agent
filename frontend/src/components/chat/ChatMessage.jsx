import { memo } from "react";
import { motion } from "framer-motion";
import { UserRound } from "lucide-react";
import { cn, formatMessageTime } from "../../utils/helpers";
import KodeeAvatar from "./KodeeAvatar";

function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <motion.article
      className={cn("flex gap-3", isUser && "justify-end")}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {!isUser ? (
        <KodeeAvatar className="mt-1 h-8 w-8 rounded-full" />
      ) : null}

      <div className={cn("max-w-[82%]", isUser && "flex flex-col items-end")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm",
            isUser
              ? "rounded-br-md bg-gradient-to-r from-brand-orange via-orange-100 to-brand-blue text-slate-950"
              : "rounded-bl-md border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-100",
          )}
        >
          {message.content}
        </div>
        <time className="mt-1 block px-1 text-[11px] font-medium text-slate-400">
          {formatMessageTime(message.createdAt)}
        </time>
      </div>

      {isUser ? (
        <div className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-950">
          <UserRound size={15} aria-hidden="true" />
        </div>
      ) : null}
    </motion.article>
  );
}

export default memo(ChatMessage);
