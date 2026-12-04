module.exports = {
  name: "settings",
  description: "Show bot settings",

  async execute(sock, sender, args, message) {
    const config = require("../../config");

    const text = `
╭━━━〔 ⚙️ SETTINGS 〕━━━╮

🤖 *Bot:* Android Kunjappan
👑 *Owner:* ${config.owner}
📦 *Plugin System:* Active
🧠 *AI:* Available
💬 *Prefix:* .
🔌 *Plugins:* Loaded

╰━━━━━━━━━━━━━━━━━━╯
`;

    await sock.sendMessage(sender, { text });
  },
};
