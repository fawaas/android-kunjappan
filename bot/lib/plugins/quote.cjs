module.exports = {
  name: "quote",
  description: "Send a random quote",

  execute: async (sock, sender, args, message) => {
    const quotes = [
      "Dream big. Work hard. Stay humble.",
      "Be yourself; everyone else is already taken.",
      "Great things take time.",
      "Silence is better than unnecessary words.",
      "Your future depends on what you do today.",
      "Small steps every day lead to big results.",
      "Stay focused. Ignore the noise.",
      "Success is built on consistency.",
      "Believe in yourself.",
      "Make it happen.",
    ];

    const quote = quotes[Math.floor(Math.random() * quotes.length)];

    await sock.sendMessage(sender, {
      text: `✨ *Daily Inspiration*\n\n_${quote}_\n\n— Android Kunjappan`,
    });
  },
};
