module.exports = {
  name: "love",
  description: "Send a random love message",

  async execute(sock, sender, args, message) {
    const messages = [
      "❤️ Love is the most beautiful thing in the world.",
      "💕 Someone's smile can make an entire day better.",
      "🥹 You deserve a love that feels like peace.",
      "💘 Love is not just words, it's actions.",
      "🌹 A little love makes a big difference.",
      "✨ The right person makes ordinary moments special.",
      "❤️ Never forget to love yourself first.",
      "💌 Sometimes the smallest gestures mean the most.",
    ];

    const random = messages[Math.floor(Math.random() * messages.length)];

    await sock.sendMessage(sender, {
      text: `💗 *LOVE MESSAGE*\n\n${random}`,
    });
  },
};
