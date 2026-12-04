module.exports = {
  name: "tagadmins",
  description: "Tag all group admins",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "This command works only in groups.",
      });
    }

    const metadata = await sock.groupMetadata(sender);
    const admins = metadata.participants.filter((p) => p.admin);

    const mentions = admins.map((p) => p.id);

    const text =
      "👑 *GROUP ADMINS*\n\n" +
      admins.map((p) => `👑 @${p.id.split("@")[0]}`).join("\n");

    await sock.sendMessage(sender, {
      text,
      mentions,
    });
  },
};
