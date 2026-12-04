module.exports = {
  name: "ghost",
  description: "Activate ghost mode",

  async execute(sock, sender, args, message) {
    const responses = [
      "👻 Boo! I'm haunting this chat!",
      "🌫️ Ghost mode activated... spooky vibes!",
      "👻 Did you hear that? It was me!",
      "🕯️ A ghost has entered the chat!",
      "💀 Spooky but harmless!",
      "👻 Invisible vibes, visible chaos!",
    ];

    const random = responses[Math.floor(Math.random() * responses.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
