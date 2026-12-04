module.exports = {
  name: "groupstats",
  description: "Show group statistics",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    const metadata = await sock.groupMetadata(sender);
    const participants = metadata.participants;

    const admins = participants.filter((p) => p.admin).length;
    const members = participants.length - admins;

    const text = `
📊 *GROUP STATISTICS*

🏷️ *Name:* ${metadata.subject}
👥 *Total members:* ${participants.length}
👑 *Admins:* ${admins}
👤 *Members:* ${members}
🆔 *Group ID:* ${sender}
`;

    await sock.sendMessage(sender, { text });
  },
};
