module.exports = {
  name: "groupdesc",
  description: "Update group description",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    const description = args.join(" ");

    if (!description) {
      return sock.sendMessage(sender, {
        text: "📝 Usage: .groupdesc Your new group description",
      });
    }

    try {
      await sock.groupUpdateDescription(sender, description);

      await sock.sendMessage(sender, {
        text: "✅ Group description updated!",
      });
    } catch (error) {
      console.error(error);

      await sock.sendMessage(sender, {
        text: "❌ Failed to update description. Make sure the bot is a group admin.",
      });
    }
  },
};
