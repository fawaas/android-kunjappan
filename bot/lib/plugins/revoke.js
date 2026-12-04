export default {
  name: "revoke",
  command: "revoke",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
    }

    const metadata = await sock.groupMetadata(sender);
    const requester = message.key.participant;

    // Check requester admin
    const requesterData = metadata.participants.find((p) => p.id === requester);

    if (!requesterData || !requesterData.admin) {
      return sock.sendMessage(sender, {
        text: "❌ Only group admins can reset the invite link!",
      });
    }

    // Check bot admin
    const botNumber = sock.user.id.split(":")[0].split("@")[0];
    const botData = metadata.participants.find(
      (p) => p.id.split("@")[0].split(":")[0] === botNumber,
    );

    if (!botData || !botData.admin) {
      return sock.sendMessage(sender, {
        text: "❌ I need group admin permission!",
      });
    }

    const newCode = await sock.groupRevokeInvite(sender);

    await sock.sendMessage(sender, {
      text: `🔄 Group invite link reset successfully!\n\n🔗 New link:\nhttps://chat.whatsapp.com/${newCode}`,
    });
  },
};
