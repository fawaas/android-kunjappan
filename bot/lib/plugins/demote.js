export default {
  name: "demote",
  command: "demote",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
    }

    const metadata = await sock.groupMetadata(sender);
    const requester = message.key.participant;

    // Requester admin check
    const requesterData = metadata.participants.find((p) => p.id === requester);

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
        text: "❌ I need admin permission to demote members!",
      });
    }

    // Get target from replied message
    const target =
      message.message?.extendedTextMessage?.contextInfo?.participant;

    if (!target) {
      return sock.sendMessage(sender, {
        text: "⚠️ Reply to an admin's message with .demote",
      });
    }

    const targetData = metadata.participants.find((p) => p.id === target);

    if (!targetData || !targetData.admin) {
      return sock.sendMessage(sender, {
        text: "❌ This member is not an admin!",
      });
    }

    await sock.groupParticipantsUpdate(sender, [target], "demote");

    await sock.sendMessage(sender, {
      text: "✅ Admin demoted successfully!",
    });
  },
};
