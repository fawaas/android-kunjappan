module.exports = {
  name: "devinfo",
  description: "Show developer information",

  async execute(sock, sender, args, message) {
    await sock.sendMessage(sender, {
      text: `👨‍💻 *BOT DEVELOPER*

👑 Name: Mohd Fawas
🤖 Bot: Android Kunjappan
⚙️ Runtime: Node.js
📡 Platform: WhatsApp

✨ Built with passion!`,
    });
  },
};
