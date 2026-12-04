module.exports = {
  name: "timer",
  description: "Set a short countdown timer",

  async execute(sock, sender, args, message) {
    const seconds = Number(args[0]);

    if (!Number.isInteger(seconds) || seconds < 1 || seconds > 60) {
      return sock.sendMessage(sender, {
        text: "⏱️ Usage: .timer 10\n\nChoose between 1 and 60 seconds.",
      });
    }

    await sock.sendMessage(sender, {
      text: `⏱️ Timer started for ${seconds} seconds!`,
    });

    setTimeout(async () => {
      try {
        await sock.sendMessage(sender, {
          text: "⏰ *TIME'S UP!*",
        });
      } catch (error) {
        console.error("Timer error:", error);
      }
    }, seconds * 1000);
  },
};
