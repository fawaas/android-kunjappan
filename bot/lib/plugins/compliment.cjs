module.exports = {
  name: "compliment",
  description: "Send a random compliment",

  async execute(sock, sender, args, message) {
    const compliments = [
      "✨ You're doing better than you think!",
      "🌟 Your energy makes a difference!",
      "💎 You're one of a kind!",
      "🚀 Keep going, you're capable of amazing things!",
      "😊 You deserve all the good things coming your way!",
      "🔥 You're stronger than your excuses!",
      "🌈 Keep shining, the world needs your light!",
      "💫 You're built for great things!",
    ];

    const random = compliments[Math.floor(Math.random() * compliments.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
