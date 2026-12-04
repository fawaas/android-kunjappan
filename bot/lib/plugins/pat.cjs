module.exports = {
  name: "pat",
  description: "Send a virtual pat",

  async execute(sock, sender, args, message) {
    const pats = [
      "🐾 Head pat delivered!",
      "😊 *pat pat* You're doing great!",
      "✨ A gentle virtual pat for you!",
      "🐱 Pat received. Stay awesome!",
      "💖 Pat pat! Have a wonderful day!",
      "🌟 You deserve a little kindness today!",
    ];

    const random = pats[Math.floor(Math.random() * pats.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
