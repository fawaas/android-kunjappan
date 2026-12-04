module.exports = {
  name: "profile",
  description: "Show member profile information",

  execute: async (sock, sender, args, message) => {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "This command works in groups or private chats.",
      });
    }

    try {
      const group = await sock.groupMetadata(sender);
      const quoted = message.message?.extendedTextMessage?.contextInfo;

      const target = quoted?.participant || message.key.participant;

      const member = group.participants.find((p) => p.id === target);

      if (!member) {
        return sock.sendMessage(sender, {
          text: "Member not found.",
        });
      }

      const number = target.split("@")[0];
      const admin = member.admin ? "Yes" : "No";

      await sock.sendMessage(sender, {
        text: `👤 *MEMBER PROFILE*\n\n📱 Number: ${number}\n👑 Admin: ${admin}\n🏷️ Group: ${group.subject}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Unable to fetch member profile.",
      });
    }
  },
};
