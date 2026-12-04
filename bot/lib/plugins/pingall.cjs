module.exports = {
  name: "pingall",
  description: "Mention all group members",

  execute: async (sock, sender, args, message) => {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "This command works only in groups.",
      });
    }

    try {
      const group = await sock.groupMetadata(sender);
      const members = group.participants.map((p) => p.id);

      const text = args.join(" ") || "📢 Attention everyone!";

      await sock.sendMessage(sender, {
        text: `📢 *${text}*\n\n${members.map((id) => `@${id.split("@")[0]}`).join(" ")}`,
        mentions: members,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Unable to mention all members.",
      });
    }
  },
};
