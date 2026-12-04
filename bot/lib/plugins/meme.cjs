module.exports = {
  name: "meme",
  description: "Send a random meme-style joke",

  async execute(sock, sender, args, message) {
    const memes = [
      "🗿 Me: I'll sleep early today. Also me at 3 AM: 👀",
      "😂 99% battery... 1% motivation.",
      "💀 When the code works but you don't know why.",
      "🤡 Me after saying '5 minutes' and disappearing for 3 hours.",
      "😭 Monday exists just to ruin weekends.",
      "🗿 Brain: Don't do it. Me: Already done.",
      "🤣 WiFi disconnected. My entire personality disconnected too.",
      "😎 Confidence: 100%. Skill: loading...",
      "😂 Me opening VS Code just to stare at the screen.",
      "💀 Error 404: Motivation not found.",
    ];

    const random = memes[Math.floor(Math.random() * memes.length)];

    await sock.sendMessage(sender, {
      text: `😂 *MEME MODE*\n\n${random}`,
    });
  },
};
