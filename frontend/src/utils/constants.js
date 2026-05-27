export const STORAGE_KEYS = {
  messages: "kodee.messages",
  category: "kodee.category",
  open: "kodee.isOpen",
  theme: "kodee.theme",
};

export const DEFAULT_CATEGORY = "Products";

export const INITIAL_BOT_MESSAGE = {
  id: "welcome-message",
  role: "assistant",
  content: "Hi, I am Kodee. Pick a topic below or ask me anything about hosting, builders, automation, or plans.",
  createdAt: new Date().toISOString(),
};
