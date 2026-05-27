function buildMockReply({ category, message }) {
  return `This is a mock AI response for ${category}. I received: "${message}". Soon this endpoint can call a real AI model or support knowledge base.`;
}

export default function handler(req, res) {
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { category = "Products", message = "" } = req.body || {};

  if (!message.trim()) {
    return res.status(400).json({ error: "Message is required." });
  }

  return res.status(200).json({
    reply: buildMockReply({ category, message }),
  });
}
