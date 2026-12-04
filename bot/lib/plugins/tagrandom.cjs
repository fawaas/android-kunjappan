module.exports = {
  name: "tagrandom",
  description: "Tag a random group member",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    const metadata = await sock.groupMetadata(sender);

    const members = metadata.participants.filter((p) => !p.admin);

    if (!members.length) {
      return sock.sendMessage(sender, {
        text: "No eligible members found.",
      });
    }

    const random = members[Math.floor(Math.random() * members.length)];

    const jid = random.id;

    await sock.sendMessage(sender, {
      text: `🎲 Random member:\n\n👤 @${jid.split("@")[0]}`,
      mentions: [jid],
    });
  },
};
