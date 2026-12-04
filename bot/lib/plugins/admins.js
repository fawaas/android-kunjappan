export default {
  name: "admins",
  command: "admins",

  async execute(sock, sender) {
    if (!sender.endsWith("@g.us")) {
      await sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
      return;
    }

    const metadata = await sock.groupMetadata(sender);

    const admins = metadata.participants.filter(
      (p) => p.admin === "admin" || p.admin === "superadmin",
    );

    let text = "╭━━━〔 👑 GROUP ADMINS 〕━━━╮\n\n";

    admins.forEach((admin, i) => {
      text += `┃ ${i + 1}. @${admin.id.split("@")[0]}\n`;
    });

    text += "\n╰━━━━━━━━━━━━━━━━━━╯";

    await sock.sendMessage(sender, {
      text,
      mentions: admins.map((admin) => admin.id),
    });
  },
};
