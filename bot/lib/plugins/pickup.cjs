module.exports = {
  name: "pickup",
  description: "Generate a random pickup line",

  async execute(sock, sender, args, message) {
    const lines = [
      "😏 Are you WiFi? Because I'm feeling a connection.",
      "✨ Are you a star? Because you light up my world.",
      "😂 Are you Google? Because you have everything I'm searching for.",
      "💖 Are you magic? Because everything changes when you're around.",
      "🌙 Are you the moon? Because I can't stop looking at you.",
      "🔥 Are you a developer? Because you've just compiled my heart.",
      "💘 Are you a notification? Because I get excited when you appear.",
      "🥹 Are you sunshine? Because my day gets brighter around you.",
    ];

    const random = lines[Math.floor(Math.random() * lines.length)];

    await sock.sendMessage(sender, {
      text: `😏 *PICKUP LINE*\n\n${random}`,
    });
  },
};
