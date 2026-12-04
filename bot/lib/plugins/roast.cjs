module.exports = {
  name: "roast",
  description: "Generate a playful roast",

  async execute(sock, sender, args, message) {
    const roasts = [
      "😂 You're not lazy, you're just on energy-saving mode.",
      "💀 Your brain has too many tabs open and all are frozen.",
      "🤣 Even your WiFi gets tired of your connection.",
      "😎 You're proof that loading screens can become people.",
      "🔥 You're not late, you're just running on a different timezone.",
      "😂 If procrastination was a sport, you'd still postpone the final.",
      "💀 Your logic needs a software update.",
      "🤣 You bring chaos wherever you go, and somehow call it a plan.",
      "😏 You're the human version of a typo.",
      "😂 Your alarm clock has officially given up on you.",
    ];

    const random = roasts[Math.floor(Math.random() * roasts.length)];

    await sock.sendMessage(sender, {
      text: `🔥 *ROAST TIME*\n\n${random}`,
    });
  },
};
