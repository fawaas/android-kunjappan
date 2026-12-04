export default {
  name: "promote",
  command: "promote",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
    }

    const metadata = await sock.groupMetadata(sender);
    const requester = message.key.participant;
    const requesterData = metadata.participants.find((p) => p.id === requester);

    // Requester admin check
    if (!requesterData || !requesterData.admin) {
      return sock.sendMessage(sender, {
        text: "❌ Only group admins can use this command!",
      });
    }

    // Bot admin check
    const botId = sock.user.id.split(":")[0] + "@s.whatsapp.net";
    const botData = metadata.participants.find((p) => p.id === botId);

    if (!botData || !botData.admin) {
      return sock.sendMessage(sender, {
        text: "❌ I need admin permission to promote members!",
      });
    }

    // Get replied member
    const target =
      message.message?.extendedTextMessage?.contextInfo?.participant;

    if (!target) {
      return sock.sendMessage(sender, {
        text: "⚠️ Reply to a member's message with .promote",
      });
    }

    const targetData = metadata.participants.find((p) => p.id === target);

    if (!targetData) {
      return sock.sendMessage(sender, {
        text: "❌ Member not found!",
      });
    }

    if (targetData.admin) {
      return sock.sendMessage(sender, {
        text: "ℹ️ This member is already an admin!",
      });
    }

    await sock.groupParticipantsUpdate(sender, [target], "promote");

    await sock.sendMessage(sender, {
      text: "👑 Member promoted to admin successfully!",
    });
  },
};
