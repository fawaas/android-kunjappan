module.exports = {
  name: "botstatus",
  description: "Show bot status",

  async execute(sock, sender, args, message) {
    const startTime = global.botStartTime || Date.now();
    const uptime = Math.floor((Date.now() - startTime) / 1000);

    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = uptime % 60;

    await sock.sendMessage(sender, {
      text: `📡 *BOT STATUS*

🤖 Name: Android Kunjappan
🟢 Status: Online
⏱️ Uptime: ${days}d ${hours}h ${minutes}m ${seconds}s
⚙️ Platform: Node.js
💻 Mode: WhatsApp Bot

✨ Powered by Mohd Fawas`,
    });
  },
};
