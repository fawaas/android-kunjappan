module.exports = {
  name: "goodbye",
  description: "Send a farewell message",

  async execute(sock, sender, args, message) {
    const messages = [
      "👋 See you soon!",
      "✨ Take care and stay awesome!",
      "🌙 Until next time!",
      "💙 Have a wonderful day!",
      "🚀 Keep shining. Goodbye!",
      "😊 Catch you later!",
    ];

    const random = messages[Math.floor(Math.random() * messages.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
