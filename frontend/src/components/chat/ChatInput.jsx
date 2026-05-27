import { memo, useCallback, useState } from "react";
import { SendHorizonal } from "lucide-react";
import Button from "../ui/Button";
import Textarea from "../ui/Textarea";

function ChatInput({ disabled, onSend }) {
  const [value, setValue] = useState("");

  const submitMessage = useCallback(() => {
    const nextValue = value.trim();
    if (!nextValue || disabled) return;
    onSend(nextValue);
    setValue("");
  }, [disabled, onSend, value]);

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        submitMessage();
      }
    },
    [submitMessage],
  );

  return (
    <form
      className="border-t border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950"
      onSubmit={(event) => {
        event.preventDefault();
        submitMessage();
      }}
    >
      <div className="flex items-end gap-2 rounded-[1.75rem] border border-slate-200 bg-white p-1.5 transition hover:border-slate-300 focus-within:border-brand-blue focus-within:ring-4 focus-within:ring-brand-blue/10 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20 dark:focus-within:border-blue-400">
        <Textarea
          aria-label="Ask Kodee anything"
          className="min-h-11 border-0 bg-transparent px-4 py-2.5 pr-2 shadow-none hover:border-0 focus:border-0 focus:ring-0 disabled:bg-transparent dark:border-0 dark:bg-transparent dark:hover:border-0 dark:focus:border-0"
          disabled={disabled}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Kodee anything..."
          value={value}
        />
        <Button
          aria-label="Send message"
          className="mb-0.5 h-10 w-10"
          disabled={disabled || !value.trim()}
          size="icon"
          type="submit"
        >
          <SendHorizonal size={17} aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}

export default memo(ChatInput);
