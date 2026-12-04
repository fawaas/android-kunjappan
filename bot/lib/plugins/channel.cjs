module.exports = {
  name: "channel",
  description: "Show chat type and details",

  async execute(sock, sender, args, message) {
    const isGroup = sender.endsWith("@g.us");

    let text = `
📡 *CHAT INFORMATION*

📍 *Type:* ${isGroup ? "Group" : "Private Chat"}
🆔 *Chat ID:* ${sender}
`;

    if (isGroup) {
      try {
        const metadata = await sock.groupMetadata(sender);
        text += `🏷️ *Group:* ${metadata.subject}\n👥 *Members:* ${metadata.participants.length}`;
      } catch {
        text += "⚠️ Could not fetch group details.";
      }
    }

    await sock.sendMessage(sender, { text });
  },
};
