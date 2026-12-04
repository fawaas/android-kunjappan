module.exports = {
  name: "botinfo",
  description: "Show bot information",

  async execute(sock, sender, args, message) {
    const text = `
╭━━━〔 🤖 BOT INFO 〕━━━╮

🤖 *Name:* Android Kunjappan
⚙️ *Engine:* Baileys
🧩 *System:* Plugin-based
🧠 *AI:* Groq
💻 *Platform:* Node.js
📡 *Status:* Online

╰━━━━━━━━━━━━━━━━━━╯
`;

    await sock.sendMessage(sender, { text });
  },
};
