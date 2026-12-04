module.exports = {
  name: "cry",
  description: "Send a dramatic crying message",

  async execute(sock, sender, args, message) {
    const messages = [
      "😭 I'm literally crying!",
      "🥲 Pain is real.",
      "😭 Somebody bring tissues!",
      "💔 This is too emotional!",
      "🥹 Tears loading...",
      "😭 Dramatic mode activated!",
    ];

    const random = messages[Math.floor(Math.random() * messages.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
