import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle } from "lucide-react";
import { useChatContext } from "../../context/ChatContext";
import Button from "../ui/Button";
import ChatBody from "./ChatBody";
import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";
import SuggestionTray from "./SuggestionTray";

export default function ChatWidget() {
  const {
    clearChat,
    isLoading,
    loadingStage,
    isOpen,
    messages,
    selectedCategory,
    sendMessage,
    setIsOpen,
    setSelectedCategory,
    suggestions,
    theme,
    toggleTheme,
  } = useChatContext();
  const [isSuggestionTrayOpen, setIsSuggestionTrayOpen] = useState(true);

  const handleCategorySelect = useCallback(
    (category) => {
      setSelectedCategory(category);
      setIsSuggestionTrayOpen(true);
    },
    [setSelectedCategory],
  );

  const handleSuggestionSelect = useCallback(
    (question) => {
      sendMessage(question);
      setIsSuggestionTrayOpen(false);
    },
    [sendMessage],
  );

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {isOpen ? (
          <motion.section
            aria-label="Kodee AI support chat"
            className="fixed inset-x-3 bottom-3 top-3 flex overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 shadow-widget sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(720px,calc(100vh-48px))] sm:w-[420px] dark:border-white/10 dark:bg-slate-950"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative flex min-h-0 w-full flex-col">
              <ChatHeader
                onClear={clearChat}
                onClose={() => setIsOpen(false)}
                onToggleTheme={toggleTheme}
                theme={theme}
              />
              <ChatBody
                isLoading={isLoading}
                loadingStage={loadingStage}
                messages={messages}
              />
              <SuggestionTray
                disabled={isLoading}
                isExpanded={isSuggestionTrayOpen}
                onCategorySelect={handleCategorySelect}
                onSelectSuggestion={handleSuggestionSelect}
                onToggle={() => setIsSuggestionTrayOpen((current) => !current)}
                selectedCategory={selectedCategory}
                suggestions={suggestions}
              />
              <ChatInput
                disabled={isLoading}
                onSend={sendMessage}
              />
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      {!isOpen ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6"
        >
          <Button
            aria-label="Open Kodee AI support chat"
            className="h-16 w-16 shadow-widget"
            onClick={() => setIsOpen(true)}
            size="icon"
          >
            <span className="relative">
              <MessageCircle size={26} aria-hidden="true" />
              <Bot
                className="absolute -right-2 -top-2 rounded-full bg-white p-0.5 text-brand-blue"
                size={17}
                aria-hidden="true"
              />
            </span>
          </Button>
        </motion.div>
      ) : null}
    </div>
  );
}
