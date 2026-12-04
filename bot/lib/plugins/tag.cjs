module.exports = {
  name: "tag",
  description: "Mention a WhatsApp number",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    const number = args[0]?.replace(/\D/g, "");

    if (!number) {
      return sock.sendMessage(sender, {
        text: "Usage: .tag 919876543210",
      });
    }

    const jid = `${number}@s.whatsapp.net`;

    await sock.sendMessage(sender, {
      text: `👋 Hello @${number}`,
      mentions: [jid],
    });
  },
};
