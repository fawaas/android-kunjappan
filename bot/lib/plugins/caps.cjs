module.exports = {
  name: "caps",
  description: "Random caption",

  async execute(sock, sender, args, message) {
    const captions = [
      "✨ Silence speaks louder than words.",
      "🖤 Built differently.",
      "🚀 Dream big. Move quietly.",
      "🌙 Lost in my own world.",
      "👑 No competition, just evolution.",
      "⚡ Less talk. More action.",
      "🌊 Calm mind. Wild soul.",
      "🕶️ Energy never lies.",
      "🔥 Focused on becoming.",
      "💫 Creating my own story."
    ];

    const caption = captions[Math.floor(Math.random() * captions.length)];

    await sock.sendMessage(sender, { text: caption });
  }
};
