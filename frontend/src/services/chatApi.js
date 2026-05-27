const API_URL = "/api/chat";

export async function sendChatMessage({ message, category, history }) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, category, history }),
  });

  if (!response.ok) {
    throw new Error("Kodee could not answer right now.");
  }

  return response.json();
}
