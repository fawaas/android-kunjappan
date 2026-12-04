module.exports = {
  name: "whisper",
  description: "Send a random whisper",

  async execute(sock, sender, args, message) {
    const whispers = [
      "🤫 Psst... you're secretly awesome.",
      "👀 I've got a secret: keep going!",
      "🤫 Quietly reminding you to take a break.",
      "✨ Psst... good things are coming.",
      "😏 Secret mode: activated.",
      "🤫 Don't tell anyone, but you're a legend.",
    ];

    const random = whispers[Math.floor(Math.random() * whispers.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
