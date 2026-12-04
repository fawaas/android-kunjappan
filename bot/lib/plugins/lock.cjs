module.exports = {
  name: "lock",
  description: "Restrict group messaging to admins",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    try {
      await sock.groupSettingUpdate(sender, "announcement");

      await sock.sendMessage(sender, {
        text: "🔒 *Group locked!*\n\nOnly admins can send messages.",
      });
    } catch (error) {
      console.error(error);

      await sock.sendMessage(sender, {
        text: "❌ Failed to lock group. The bot may need admin permissions.",
      });
    }
  },
};
