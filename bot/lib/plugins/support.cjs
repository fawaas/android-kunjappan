module.exports = {
  name: "support",
  description: "Get bot support information",

  async execute(sock, sender, args, message) {
    await sock.sendMessage(sender, {
      text: `🛠️ *ANDROID KUNJAPPAN SUPPORT*

Need help with the bot?

• Report a bug
• Request a feature
• Ask for help

👑 *Bot Owner:* Mohd Fawas
📞 *Contact:* 9207343986

🤖 Powered by Android Kunjappan`,
    });
  },
};
