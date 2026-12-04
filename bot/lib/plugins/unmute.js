export default {
  name: "unmute",
  command: "unmute",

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
        text: "❌ I need admin permission!",
      });
    }

    await sock.groupSettingUpdate(sender, "not_announcement");

    await sock.sendMessage(sender, {
      text: "🔊 Group unmuted! Everyone can send messages now.",
    });
  },
};
