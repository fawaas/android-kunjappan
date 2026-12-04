module.exports = {
  name: "rate",
  description: "Rate Android Kunjappan",

  async execute(sock, sender, args, message) {
    const ratings = [
      "⭐ 1/5 — We'll improve!",
      "⭐⭐ 2/5 — Thanks for trying!",
      "⭐⭐⭐ 3/5 — Not bad!",
      "⭐⭐⭐⭐ 4/5 — Awesome!",
      "⭐⭐⭐⭐⭐ 5/5 — Legendary!",
    ];

    await sock.sendMessage(sender, {
      text: `⭐ *RATE ANDROID KUNJAPPAN*

How would you rate this bot?

${ratings.join("\n")}

💬 Send your feedback directly to the owner:
👑 Mohd Fawas
📞 9207343986`,
    });
  },
};
