module.exports = {
  name: "react",
  description: "React to a message",

  execute: async (sock, sender, args, message) => {
    if (!message.message?.extendedTextMessage?.contextInfo?.stanzaId) {
      return sock.sendMessage(sender, {
        text: "Reply to a message with .react ❤️",
      });
    }

    const emoji = args.join(" ") || "❤️";
    const quoted = message.message.extendedTextMessage.contextInfo;

    await sock.sendMessage(sender, {
      react: {
        text: emoji,
        key: {
          remoteJid: sender,
          id: quoted.stanzaId,
          participant: quoted.participant,
        },
      },
    });
  },
};
