module.exports = {
  name: "uptime",
  description: "Show bot uptime",

  execute: async (sock, sender, args, message) => {
    const uptime = process.uptime();

    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);

    await sock.sendMessage(sender, {
      text: `⏱️ *ANDROID KUNJAPPAN UPTIME*\n\n🗓️ ${days} days\n🕒 ${hours} hours\n⏰ ${minutes} minutes\n⚡ ${seconds} seconds`,
    });
  },
};
