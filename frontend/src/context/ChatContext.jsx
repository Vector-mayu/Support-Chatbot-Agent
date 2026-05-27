import { createContext, useContext, useEffect, useMemo } from "react";
import { useChat } from "../hooks/useChat";

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const chat = useChat();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", chat.theme === "dark");
  }, [chat.theme]);

  const value = useMemo(() => chat, [chat]);

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChatContext() {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error("useChatContext must be used within ChatProvider");
  }

  return context;
}
