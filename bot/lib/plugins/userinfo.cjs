module.exports = {
  name: "userinfo",
  description: "Show sender information",

  async execute(sock, sender, args, message) {
    const user = message.key.participant || sender;
    const number = user.split("@")[0];

    await sock.sendMessage(sender, {
      text: `👤 *USER INFO*

📱 Number: ${number}
💬 Chat: ${sender.endsWith("@g.us") ? "Group" : "Private"}

🤖 Android Kunjappan`,
    });
  },
};
