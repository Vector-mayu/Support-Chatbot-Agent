import { memo } from "react";
import { motion } from "framer-motion";
import { useAutoScroll } from "../../hooks/useAutoScroll";
import ChatMessage from "./ChatMessage";
import EmptyState from "./EmptyState";
import TypingIndicator from "./TypingIndicator";

function ChatBody({
  isLoading,
  loadingStage,
  messages,
}) {
  const endRef = useAutoScroll([messages.length, isLoading]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="scrollbar-hide min-h-0 flex-1 overflow-y-auto">
        <EmptyState />

        <section className="space-y-4 px-5 pb-5 pt-2" aria-label="Chat messages">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {isLoading ? (
            <motion.div
              className="flex"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <TypingIndicator label={loadingStage} />
            </motion.div>
          ) : null}

          <div ref={endRef} />
        </section>
      </div>
    </div>
  );
}

export default memo(ChatBody);
