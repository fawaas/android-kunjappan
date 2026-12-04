module.exports = {
  name: "morning",
  description: "Send a good morning message",

  async execute(sock, sender, args, message) {
    const messages = [
      "☀️ Good morning! Make today count.",
      "🌻 A new day, a new opportunity. Good morning!",
      "✨ Wake up, smile and shine!",
      "🌅 May your day be filled with happiness and success.",
      "💛 Sending positive vibes for your morning!",
      "🚀 Start today with confidence. You've got this!",
    ];

    const random = messages[Math.floor(Math.random() * messages.length)];

    await sock.sendMessage(sender, {
      text: `☀️ *GOOD MORNING*\n\n${random}`,
    });
  },
};
