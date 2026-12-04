const hashtagGroups = {
  travel:
    "#travel #wanderlust #travelgram #explore #adventure #nature #travelphotography",
  fashion:
    "#fashion #style #ootd #fashionstyle #streetstyle #outfitinspiration",
  photography:
    "#photography #photooftheday #visualsoflife #portraitphotography #shotonphone",
  fitness: "#fitness #fitnessmotivation #workout #gym #healthylifestyle",
  lifestyle: "#lifestyle #instagood #dailyvibes #goodvibes #aesthetic #moments",
  love: "#love #happiness #beautifulmoments #memories #forever",
  food: "#foodie #foodphotography #instafood #foodlover #delicious",
};

module.exports = {
  name: "instahashtag",
  description: "Generate Instagram hashtags",

  async execute(sock, sender, args) {
    const topic = Array.isArray(args)
      ? args.join(" ").trim().toLowerCase()
      : String(args || "")
          .trim()
          .toLowerCase();

    if (!topic) {
      return sock.sendMessage(sender, {
        text: "🏷️ Usage: .instahashtag travel\n\nTopics: travel, fashion, photography, fitness, lifestyle, love, food",
      });
    }

    const hashtags = hashtagGroups[topic];

    if (!hashtags) {
      return sock.sendMessage(sender, {
        text: "❌ Topic not found.\nTry: travel, fashion, photography, fitness, lifestyle, love or food.",
      });
    }

    await sock.sendMessage(sender, {
      text: `╭━━〔 🏷️ INSTAGRAM HASHTAGS 〕━━╮\n\n${hashtags}\n\n╰━━━━━━━━━━━━━━━━━━╯\n\n📋 Copy and use these hashtags!`,
    });
  },
};
