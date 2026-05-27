export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function createMessage(role, content) {
  return {
    id: crypto.randomUUID(),
    role,
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };
}

export function formatMessageTime(value) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
