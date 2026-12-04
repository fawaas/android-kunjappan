module.exports = {
  name: "whois",
  description: "Show member details",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    const context = message.message?.extendedTextMessage?.contextInfo;
    const target = context?.participant;

    if (!target) {
      return sock.sendMessage(sender, {
        text: "👤 Reply to a member's message with .whois",
      });
    }

    try {
      const metadata = await sock.groupMetadata(sender);
      const member = metadata.participants.find(
        (p) => p.id === target || p.id.split(":")[0] === target.split(":")[0],
      );

      const isAdmin =
        member?.admin === "admin" || member?.admin === "superadmin";

      await sock.sendMessage(sender, {
        text: `👤 *MEMBER INFO*\n\n🆔 *ID:* ${target}\n👑 *Admin:* ${isAdmin ? "Yes" : "No"}\n📍 *Group:* ${metadata.subject}`,
        mentions: [target],
      });
    } catch (error) {
      console.error(error);
      await sock.sendMessage(sender, {
        text: "❌ Could not fetch member information.",
      });
    }
  },
};
