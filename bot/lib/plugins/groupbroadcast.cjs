module.exports = {
  name: "groupbroadcast",
  description: "Send a group announcement",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups.",
      });
    }

    const announcement = args.join(" ").trim();

    if (!announcement) {
      return sock.sendMessage(sender, {
        text: "📢 Usage: .groupbroadcast Meeting at 7 PM",
      });
    }

    const metadata = await sock.groupMetadata(sender);
    const mentions = metadata.participants.map((p) => p.id);

    await sock.sendMessage(sender, {
      text: `📢 *GROUP ANNOUNCEMENT*\n\n${announcement}`,
      mentions,
    });
  },
};
