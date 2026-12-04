module.exports = {
  name: "remindcancel",
  description: "Reminder cancellation help",

  async execute(sock, sender, args, message) {
    await sock.sendMessage(sender, {
      text: `⏰ *REMINDER CANCEL*

Your reminders are currently temporary.

Restarting the bot may cancel pending timers.

🔧 Reminder management will be upgraded soon!

🤖 Android Kunjappan`,
    });
  },
};
