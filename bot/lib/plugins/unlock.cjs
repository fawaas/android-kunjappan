module.exports = {
  name: "unlock",
  description: "Allow everyone to send messages",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    try {
      await sock.groupSettingUpdate(sender, "not_announcement");

      await sock.sendMessage(sender, {
        text: "🔓 *Group unlocked!*\n\nEveryone can send messages again.",
      });
    } catch (error) {
      console.error(error);

      await sock.sendMessage(sender, {
        text: "❌ Failed to unlock group. Check bot admin permissions.",
      });
    }
  },
};
