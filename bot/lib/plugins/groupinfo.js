export default {
  name: "groupinfo",
  command: "groupinfo",

  async execute(sock, sender) {
    if (!sender.endsWith("@g.us")) {
      await sock.sendMessage(sender, {
        text: "❌ Ee command group-il mathram work cheyyum!",
      });
      return;
    }

    const metadata = await sock.groupMetadata(sender);

    await sock.sendMessage(sender, {
      text: `╭━━━〔 📊 GROUP INFO 〕━━━╮
┃
┃ 📛 Name: ${metadata.subject}
┃ 👥 Members: ${metadata.participants.length}
┃ 🆔 Group ID: ${sender}
┃
╰━━━━━━━━━━━━━━━━━━╯`,
    });
  },
};
