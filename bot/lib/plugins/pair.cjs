module.exports = {
  name: "pair",
  description: "Check WhatsApp connection",

  async execute(sock, sender, args, message) {
    const status = sock.user;

    if (!status) {
      return sock.sendMessage(sender, {
        text: "❌ Bot is not connected.",
      });
    }

    await sock.sendMessage(sender, {
      text: `✅ *BOT CONNECTED*\n\n📱 *Name:* ${status.name || "Android Kunjappan"}\n🆔 *ID:* ${status.id}`,
    });
  },
};
