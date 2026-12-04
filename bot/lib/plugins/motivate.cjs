module.exports = {
  name: "motivate",
  description: "Send a motivational message",

  async execute(sock, sender, args, message) {
    const messages = [
      "🚀 Don't stop when you're tired. Stop when you're done.",
      "🔥 Your future is built by what you do today.",
      "💪 Small progress is still progress.",
      "🌟 Believe in yourself, even when nobody else does.",
      "⚡ Discipline beats motivation.",
      "🏆 One day or day one. You decide.",
      "🧠 Focus on progress, not perfection.",
      "🚀 Your limits are often just your assumptions.",
    ];

    const random = messages[Math.floor(Math.random() * messages.length)];

    await sock.sendMessage(sender, {
      text: `🚀 *MOTIVATION*\n\n${random}`,
    });
  },
};
