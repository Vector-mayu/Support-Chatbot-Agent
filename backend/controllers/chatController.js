export async function createChatReply(req, res, next) {
  try {
    const { category = "Products", message = "" } = req.body;

    if (!message.trim()) {
      return res.status(400).json({ error: "Message is required." });
    }

    return res.status(200).json({
      reply: buildMockReply({ category, message }),
    });
  } catch (error) {
    return next(error);
  }
}

function buildMockReply({ category, message }) {
  return `This is a mock AI response for ${category}. I received: "${message}". Soon this endpoint can call a real AI model or support knowledge base.`;
}
