module.exports = {
  name: "thanks",
  description: "Send a thank-you message",

  async execute(sock, sender, args, message) {
    const messages = [
      "🙏 You're always welcome!",
      "💖 Happy to help!",
      "✨ Anytime! That's what I'm here for.",
      "😊 No problem at all!",
      "🤝 Always here when you need me!",
      "🌟 Glad I could help!",
    ];

    const random = messages[Math.floor(Math.random() * messages.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
