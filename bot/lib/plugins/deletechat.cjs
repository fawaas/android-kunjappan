module.exports = {
  name: "deletechat",
  description: "Delete a replied-to message",

  async execute(sock, sender, args, message) {
    const context = message.message?.extendedTextMessage?.contextInfo;

    if (!context?.stanzaId || !context?.participant) {
      return sock.sendMessage(sender, {
        text: "🗑️ Reply to a message with .deletechat",
      });
    }

    try {
      await sock.sendMessage(sender, {
        delete: {
          remoteJid: sender,
          id: context.stanzaId,
          participant: context.participant,
        },
      });

      await sock.sendMessage(sender, {
        text: "✅ Delete request sent.",
      });
    } catch (error) {
      console.error(error);

      await sock.sendMessage(sender, {
        text: "❌ Unable to delete that message.",
      });
    }
  },
};
