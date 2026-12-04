module.exports = {
  name: "textstyle",
  description: "Create decorative text",

  async execute(sock, sender, args, message) {
    const text = args.join(" ");

    if (!text) {
      return sock.sendMessage(sender, {
        text: "✍️ Usage: .textstyle Hello World",
      });
    }

    const styles = [
      `✨ *${text}* ✨`,
      `『 ${text} 』`,
      `꧁༺ ${text} ༻꧂`,
      `•°• ${text} •°•`,
      `『✦』${text}『✦』`,
      `★彡 ${text} 彡★`,
      `♡ ${text} ♡`,
      `⫷ ${text} ⫸`,
      `༒ ${text} ༒`,
      `⚡ ${text} ⚡`,
    ];

    await sock.sendMessage(sender, {
      text: styles.join("\n\n"),
    });
  },
};
