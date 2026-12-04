const captions = [
  "Less perfection, more authenticity. ✨",
  "Collecting moments, not things. 📸",
  "A little moment, a lasting memory. 🤍",
  "Living my story, one frame at a time. 🎞️",
  "No rush, just my own rhythm. 🌙",
  "Some moments speak without words. 🖤",
  "Creating memories worth keeping. ✨",
  "Be your own kind of beautiful. 🌸",
  "The best is yet to come. 🚀",
  "Just another chapter of my journey. 📖",
];

module.exports = {
  name: "instacaption",
  description: "Generate Instagram captions",

  async execute(sock, sender) {
    const caption = captions[Math.floor(Math.random() * captions.length)];

    await sock.sendMessage(sender, {
      text: `╭━━〔 ✨ INSTAGRAM CAPTION 〕━━╮\n\n${caption}\n\n╰━━━━━━━━━━━━━━━━━━╯\n\n🔄 Send .instacaption for another caption.`,
    });
  },
};
