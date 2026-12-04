export default {
  name: "groupmembers",
  command: "groupmembers",

  async execute(sock, sender) {
    if (!sender.endsWith("@g.us")) {
      await sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
      return;
    }

    const metadata = await sock.groupMetadata(sender);
    const participants = metadata.participants;

    let text = `╭━━━〔 👥 GROUP MEMBERS 〕━━━╮\n\n`;
    text += `📊 Total: ${participants.length}\n\n`;

    participants.forEach((p, i) => {
      text += `${i + 1}. @${p.id.split("@")[0]}\n`;
    });

    text += `\n╰━━━━━━━━━━━━━━━━━━╯`;

    await sock.sendMessage(sender, {
      text,
      mentions: participants.map((p) => p.id),
    });
  },
};
