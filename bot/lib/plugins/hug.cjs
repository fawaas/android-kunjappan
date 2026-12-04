module.exports = {
  name: "hug",
  description: "Send a virtual hug",

  async execute(sock, sender, args, message) {
    const hugs = [
      "🤗 Sending you a big virtual hug!",
      "🫂 You deserve a warm hug today!",
      "💖 A little hug to make your day better!",
      "✨ Hug delivered successfully!",
      "🫂 Sending positive vibes and hugs!",
    ];

    const random = hugs[Math.floor(Math.random() * hugs.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
