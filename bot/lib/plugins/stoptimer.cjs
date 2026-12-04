module.exports = {
  name: "stoptimer",
  description: "Set a countdown timer",

  async execute(sock, sender, args, message) {
    const seconds = parseInt(args[0]);

    if (!seconds || seconds <= 0 || seconds > 86400) {
      return sock.sendMessage(sender, {
        text: "⏱️ Usage: .stoptimer 60\n\nSet a timer in seconds (max 24 hours).",
      });
    }

    await sock.sendMessage(sender, {
      text: `⏱️ Timer started for ${seconds} seconds!`,
    });

    setTimeout(async () => {
      try {
        await sock.sendMessage(sender, {
          text: `⏰ *Timer finished!*\n\nYour ${seconds}-second timer is complete.`,
        });
      } catch (error) {
        console.error("Timer error:", error);
      }
    }, seconds * 1000);
  },
};
