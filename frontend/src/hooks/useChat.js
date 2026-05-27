import { useCallback, useMemo, useState } from "react";
import { supportQuestions } from "../data/supportQuestions";
import { sendChatMessage } from "../services/chatApi";
import { DEFAULT_CATEGORY, INITIAL_BOT_MESSAGE, STORAGE_KEYS } from "../utils/constants";
import { createMessage } from "../utils/helpers";
import { removeStorage } from "../utils/storage";
import { useLocalStorage } from "./useLocalStorage";

const LOADING_STAGES = {
  analyzing: "Analyzing user query",
  suggesting: "Suggesting best answer",
};

const delay = (milliseconds) =>
  new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });

export function useChat() {
  const [messages, setMessages] = useLocalStorage(STORAGE_KEYS.messages, [
    INITIAL_BOT_MESSAGE,
  ]);
  const [selectedCategory, setSelectedCategory] = useLocalStorage(
    STORAGE_KEYS.category,
    DEFAULT_CATEGORY,
  );
  const [isOpen, setIsOpen] = useLocalStorage(STORAGE_KEYS.open, true);
  const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.theme, "dark");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState("");

  const suggestions = useMemo(
    () => supportQuestions[selectedCategory] ?? [],
    [selectedCategory],
  );

  const sendMessage = useCallback(
    async (rawMessage) => {
      const trimmedMessage = rawMessage.trim();
      if (!trimmedMessage || isLoading) return;

      const userMessage = createMessage("user", trimmedMessage);
      const optimisticHistory = [...messages, userMessage];

      setMessages(optimisticHistory);
      setIsLoading(true);
      setLoadingStage(LOADING_STAGES.analyzing);

      try {
        await delay(4000);
        setLoadingStage(LOADING_STAGES.suggesting);
        await delay(2000);

        const data = await sendChatMessage({
          message: trimmedMessage,
          category: selectedCategory,
          history: optimisticHistory,
        });

        setMessages((current) => [
          ...current,
          createMessage("assistant", data.reply || "This is a mock AI response."),
        ]);
      } catch (error) {
        setMessages((current) => [
          ...current,
          createMessage(
            "assistant",
            error.message || "Something went wrong. Please try again.",
          ),
        ]);
      } finally {
        setIsLoading(false);
        setLoadingStage("");
      }
    },
    [isLoading, messages, selectedCategory, setMessages],
  );

  const clearChat = useCallback(() => {
    const freshState = [
      {
        ...INITIAL_BOT_MESSAGE,
        createdAt: new Date().toISOString(),
      },
    ];

    setMessages(freshState);
    setSelectedCategory(DEFAULT_CATEGORY);
    removeStorage([STORAGE_KEYS.messages, STORAGE_KEYS.category]);
  }, [setMessages, setSelectedCategory]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, [setTheme]);

  return {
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
  };
}
