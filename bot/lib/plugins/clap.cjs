module.exports = {
  name: "clap",
  description: "Send an applause message",

  async execute(sock, sender, args, message) {
    const claps = [
      "👏👏👏 Well done!",
      "🎉 Huge applause for you!",
      "🔥 Absolute legend!",
      "👏 Keep up the amazing work!",
      "🏆 That deserves a standing ovation!",
      "✨ Bravo! Brilliant!",
    ];

    const random = claps[Math.floor(Math.random() * claps.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
