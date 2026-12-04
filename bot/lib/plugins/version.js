export default {
  name: "version",
  command: "version",
  description: "Show bot version",

  async execute(sock, sender) {
    await sock.sendMessage(sender, {
      text: `📦 *ANDROID KUNJAPPAN*

🤖 Version: 1.0.0
⚙️ Runtime: Node.js
📡 Platform: WhatsApp
🧑‍💻 Developer: Mohd Fawas

✨ Stay updated!`,
    });
  },
};
