module.exports = {
  name: "admincheck",
  description: "Check bot admin status",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    const metadata = await sock.groupMetadata(sender);
    const botId = sock.user.id.split(":")[0] + "@s.whatsapp.net";

    const bot = metadata.participants.find(
      (p) => p.id === botId || p.id.split(":")[0] === botId.split("@")[0],
    );

    const isAdmin = bot?.admin === "admin" || bot?.admin === "superadmin";

    await sock.sendMessage(sender, {
      text: isAdmin
        ? "✅ *Bot is a group admin.*"
        : "❌ *Bot is not a group admin.*\n\nPromote the bot to admin to use admin commands.",
    });
  },
};
