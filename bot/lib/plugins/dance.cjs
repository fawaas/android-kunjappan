module.exports = {
  name: "dance",
  description: "Send a dance reaction",

  async execute(sock, sender, args, message) {
    const dances = [
      "💃🕺 Dance mode activated!",
      "🪩 Let's party! 💃",
      "🎶 *dances uncontrollably* 😂",
      "🕺 Vibing to invisible music!",
      "💃✨ Dance like nobody is watching!",
      "🎵 Mood: dancing for absolutely no reason!",
    ];

    const random = dances[Math.floor(Math.random() * dances.length)];

    await sock.sendMessage(sender, {
      text: random,
    });
  },
};
