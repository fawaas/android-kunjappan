module.exports = {
  name: "complaint",
  description: "Send feedback to the bot owner",

  async execute(sock, sender, args, message) {
    const complaint = args.join(" ");

    if (!complaint) {
      return sock.sendMessage(sender, {
        text: "📝 Usage: .complaint Your feedback here",
      });
    }

    const ownerNumber = "9207343986";
    const ownerJid = `${ownerNumber}@s.whatsapp.net`;

    await sock.sendMessage(ownerJid, {
      text: `📩 *BOT FEEDBACK*

👤 From: ${sender}
🤖 Bot: Android Kunjappan

📝 Message:
${complaint}`,
    });

    await sock.sendMessage(sender, {
      text: "✅ Your feedback has been sent to the bot owner. Thank you!",
    });
  },
};
