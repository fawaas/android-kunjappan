module.exports = {
  name: "removemember",
  description: "Remove a member from the group",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    const quoted = message.message?.extendedTextMessage?.contextInfo;
    const target = quoted?.participant;

    if (!target) {
      return sock.sendMessage(sender, {
        text: "Reply to a member's message with .removemember",
      });
    }

    try {
      await sock.groupParticipantsUpdate(sender, [target], "remove");

      await sock.sendMessage(sender, {
        text: `✅ Member removed successfully.`,
      });
    } catch (error) {
      console.error(error);
      await sock.sendMessage(sender, {
        text: "❌ Failed to remove member. Check bot admin permissions.",
      });
    }
  },
};
