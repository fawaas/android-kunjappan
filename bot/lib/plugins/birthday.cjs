module.exports = {
  name: "birthday",
  description: "Send a birthday greeting",

  async execute(sock, sender, args, message) {
    const messages = [
      "🎂 Happy Birthday! May your day be full of happiness and laughter!",
      "🎉 Another year, another adventure! Happy Birthday!",
      "🎁 Wishing you success, health and happiness. Happy Birthday!",
      "🥳 May all your dreams come true. Happy Birthday!",
      "✨ Enjoy your special day to the fullest!",
      "🎈 More happiness, more success and more memories. Happy Birthday!",
    ];

    const random = messages[Math.floor(Math.random() * messages.length)];

    await sock.sendMessage(sender, {
      text: `🎂 *HAPPY BIRTHDAY*\n\n${random}`,
    });
  },
};
