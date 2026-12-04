module.exports = {
  name: "8ball",
  description: "Magic 8 Ball answers",

  execute: async (sock, sender, args, message) => {
    const question = args.join(" ");

    if (!question) {
      return sock.sendMessage(sender, {
        text: "🎱 Ask me a question!\n\nExample: .8ball Will I become successful?",
      });
    }

    const answers = [
      "Absolutely yes! ✨",
      "It is certain. 🔮",
      "Without a doubt. 💫",
      "Yes, definitely! 😎",
      "You may rely on it. 🤝",
      "Ask again later. ⏳",
      "Maybe... 👀",
      "Not sure right now. 🤔",
      "Probably not. 😬",
      "My sources say no. ❌",
      "Don't count on it. 🫠",
      "The future is looking bright! 🌟",
    ];

    const answer = answers[Math.floor(Math.random() * answers.length)];

    await sock.sendMessage(sender, {
      text: `🎱 *MAGIC 8 BALL*\n\n❓ ${question}\n\n🔮 *${answer}*`,
    });
  },
};
