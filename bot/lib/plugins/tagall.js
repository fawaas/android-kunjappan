export default {
  name: "tagall",
  command: "tagall",

  async execute(sock, sender, args) {
    if (!sender.endsWith("@g.us")) {
      await sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
      return;
    }

    const metadata = await sock.groupMetadata(sender);
    const participants = metadata.participants;

    const text = args.length ? args.join(" ") : "📢 Attention everyone!";

    let messageText = `╭━━━〔 📢 TAG ALL 〕━━━╮\n┃ ${text}\n┃\n`;

    participants.forEach((p, i) => {
      messageText += `┃ ${i + 1}. @${p.id.split("@")[0]}\n`;
    });

    messageText += `\n╰━━━━━━━━━━━━━━━━━━╯`;

    await sock.sendMessage(sender, {
      text: messageText,
      mentions: participants.map((p) => p.id),
    });
  },
};
