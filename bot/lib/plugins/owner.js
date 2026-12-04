import { config } from "../../config.js";

export default {
  name: "owner",
  command: "owner",

  async execute(sock, sender) {
    await sock.sendMessage(sender, {
      text: `╭━━━〔 👑 BOT OWNER 〕━━━╮
┃
┃ 👤 Name: Fawas
┃ 📱 Contact: ${config.ownerNumber}
┃ 🤖 Bot: ${config.botName}
┃
╰━━━━━━━━━━━━━━━━━━╯`,
    });
  },
};
