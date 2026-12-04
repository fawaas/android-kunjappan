module.exports = {
  name: "remind",
  description: "Set a simple reminder",

  execute: async (sock, sender, args, message) => {
    const seconds = parseInt(args[0]);
    const reminder = args.slice(1).join(" ");

    if (!seconds || seconds < 1 || !reminder) {
      return sock.sendMessage(sender, {
        text: "⏰ Usage: .remind 60 Drink Water\n\n60 = seconds",
      });
    }

    if (seconds > 86400) {
      return sock.sendMessage(sender, {
        text: "Maximum reminder time is 24 hours.",
      });
    }

    await sock.sendMessage(sender, {
      text: `⏰ Reminder set for ${seconds} seconds!`,
    });

    setTimeout(async () => {
      try {
        await sock.sendMessage(sender, {
          text: `⏰ *REMINDER*\n\n${reminder}`,
        });
      } catch (error) {
        console.error("Reminder error:", error);
      }
    }, seconds * 1000);
  },
};
