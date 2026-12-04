module.exports = {
  name: "remindlist",
  description: "Show reminder command help",

  async execute(sock, sender, args, message) {
    await sock.sendMessage(sender, {
      text: `📋 *REMINDER HELP*

⏰ Set a reminder:
.remindme 10m Drink water

🕐 Supported formats:
• 10s = seconds
• 10m = minutes
• 2h = hours

🤖 Android Kunjappan`,
    });
  },
};
