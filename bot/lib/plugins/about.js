export default {
  name: "about",
  command: "about",

  async execute(sock, sender) {
    await sock.sendMessage(sender, {
      text: `╭━━━〔 🤖 ANDROID KUNJAPPAN 〕━━━╮
┃
┃ 👑 Creator: Fawas
┃ 🧠 AI: Groq
┃ 💬 Language: Manglish / Malayalam
┃ ⚡ Status: Online
┃
┃ Made with ❤️
╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯`,
    });
  },
};
