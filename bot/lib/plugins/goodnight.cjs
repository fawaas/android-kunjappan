module.exports = {
  name: "goodnight",
  description: "Send a goodnight message",

  async execute(sock, sender, args, message) {
    const messages = [
      "🌙 Good night! Rest well and wake up stronger.",
      "✨ May your dreams be peaceful and your tomorrow brighter.",
      "😴 Time to recharge. Good night!",
      "🌌 Leave today's worries behind and get some peaceful sleep.",
      "💙 Sleep peacefully. Tomorrow is a fresh start.",
      "🌙 Sending peaceful vibes and sweet dreams!",
    ];

    const random = messages[Math.floor(Math.random() * messages.length)];

    await sock.sendMessage(sender, {
      text: `🌙 *GOOD NIGHT*\n\n${random}`,
    });
  },
};
