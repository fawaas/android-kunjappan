module.exports = {
  name: "dare",
  description: "Get a random dare",

  async execute(sock, sender, args, message) {
    const dares = [
      "😂 Send your funniest selfie.",
      "🎤 Sing a song for 15 seconds.",
      "😎 Change your profile picture for 10 minutes.",
      "💬 Send a random emoji to the last person you chatted with.",
      "🕺 Do a silly dance for 20 seconds.",
      "🤣 Tell a joke without laughing.",
      "🎭 Act like a movie character for 30 seconds.",
      "📸 Take a random photo of something around you.",
      "🥳 Say 3 nice things about someone in this group.",
      "🎵 Hum a song and let others guess it.",
    ];

    const random = dares[Math.floor(Math.random() * dares.length)];

    await sock.sendMessage(sender, {
      text: `🔥 *DARE*\n\n${random}`,
    });
  },
};
