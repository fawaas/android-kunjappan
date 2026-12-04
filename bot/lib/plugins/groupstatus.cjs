module.exports = {
  name: "groupstatus",
  description: "Show group settings and status",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    try {
      const metadata = await sock.groupMetadata(sender);

      const admins = metadata.participants.filter((p) => p.admin);
      const members = metadata.participants.length;

      await sock.sendMessage(sender, {
        text: `📋 *GROUP STATUS*\n\n🏷️ *Name:* ${metadata.subject}\n👥 *Members:* ${members}\n👑 *Admins:* ${admins.length}\n🆔 *ID:* ${sender}\n\n🔒 *Announcement mode:* Check WhatsApp group settings`,
      });
    } catch (error) {
      console.error(error);

      await sock.sendMessage(sender, {
        text: "❌ Couldn't fetch group status.",
      });
    }
  },
};
