module.exports = {
  name: "autostatus",
  description: "Show bot uptime and connection status",

  async execute(sock, sender, args, message) {
    const start = global.botStartTime || Date.now();
    const uptime = Date.now() - start;

    const seconds = Math.floor(uptime / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    const text = `
📡 *ANDROID KUNJAPPAN*

🟢 *Status:* Online
⏱️ *Uptime:* ${days}d ${hours % 24}h ${minutes % 60}m ${seconds % 60}s
🤖 *Engine:* Baileys
`;

    await sock.sendMessage(sender, { text });
  },
};
