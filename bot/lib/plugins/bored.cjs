module.exports = {
  name: "bored",
  description: "Suggest something fun to do",

  async execute(sock, sender, args, message) {
    const activities = [
      "🎧 Listen to a song you've never heard before.",
      "📸 Take a creative photo of something around you.",
      "🍳 Try making a new snack.",
      "🧠 Learn one random new fact.",
      "🎮 Play a game with your friends.",
      "✍️ Write down 5 goals for this month.",
      "🌅 Watch the sunset today.",
      "📱 Message an old friend.",
      "🎬 Watch a movie you've been postponing.",
      "🚶 Go for a short walk and explore.",
    ];

    const random = activities[Math.floor(Math.random() * activities.length)];

    await sock.sendMessage(sender, {
      text: `🎲 *BOREDOM BREAKER*\n\n${random}`,
    });
  },
};
