module.exports = {
  name: "groupname",
  description: "Change group name",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    const name = args.join(" ").trim();

    if (!name) {
      return sock.sendMessage(sender, {
        text: "🏷️ Usage: .groupname New Group Name",
      });
    }

    try {
      await sock.groupUpdateSubject(sender, name);

      await sock.sendMessage(sender, {
        text: "✅ Group name updated successfully!",
      });
    } catch (error) {
      console.error(error);

      await sock.sendMessage(sender, {
        text: "❌ Failed to change group name. Check bot admin permissions.",
      });
    }
  },
};
