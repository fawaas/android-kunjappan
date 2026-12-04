module.exports = {
  name: "emoji",
  description: "Send a random emoji",

  execute: async (sock, sender, args, message) => {
    const emojis = [
      "😂",
      "🔥",
      "❤️",
      "🥶",
      "😎",
      "🤯",
      "👀",
      "🥳",
      "💀",
      "✨",
      "🚀",
      "🤝",
      "🐱",
      "🌚",
      "💯",
      "🫡",
      "🥹",
      "⚡",
      "🍀",
      "🎯",
      "🦋",
      "🌈",
      "🤖",
      "👑",
    ];

    const emoji = emojis[Math.floor(Math.random() * emojis.length)];

    await sock.sendMessage(sender, {
      text: emoji,
    });
  },
};
