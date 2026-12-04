module.exports = {
  name: "highfive",
  description: "Send a virtual high five",

  async execute(sock, sender, args, message) {
    const messages = [
      "✋ High five!",
      "🙌 Boom! High five delivered!",
      "✋✨ That deserves a high five!",
      "🤝 Virtual high five, legend!",
      "🙌 Teamwork makes the dream work!",
      "✋ High five! Keep winning!",
    ];

    const random = messages[Math.floor(Math.random() * messages.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
