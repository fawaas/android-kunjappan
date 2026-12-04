export default {
  name: "delete",
  command: "delete",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
    }

    const quoted = message.message?.extendedTextMessage?.contextInfo;

    if (!quoted?.stanzaId || !quoted?.participant) {
      return sock.sendMessage(sender, {
        text: "⚠️ Reply to the bot's message with .delete",
      });
    }

    const botJid = sock.user.id.split(":")[0] + "@s.whatsapp.net";

    const quotedParticipant = quoted.participant.split(":")[0];

    if (quotedParticipant !== botJid.split(":")[0]) {
      return sock.sendMessage(sender, {
        text: "❌ I can only delete my own messages!",
      });
    }

    await sock.sendMessage(sender, {
      delete: {
        remoteJid: sender,
        fromMe: true,
        id: quoted.stanzaId,
      },
    });
  },
};
