module.exports = {
  name: "remindme",
  description: "Set a reminder",

  async execute(sock, sender, args, message) {
    const time = args[0];
    const reminder = args.slice(1).join(" ");

    if (!time || !reminder) {
      return sock.sendMessage(sender, {
        text: "🔔 Usage:\n.remindme 10m Drink water\n.remindme 1h Study\n.remindme 30s Check something",
      });
    }

    const match = time.match(/^(\d+)(s|m|h)$/i);

    if (!match) {
      return sock.sendMessage(sender, {
        text: "❌ Use seconds (s), minutes (m), or hours (h).",
      });
    }

    const value = parseInt(match[1]);
    const unit = match[2].toLowerCase();

    const multiplier = {
      s: 1000,
      m: 60000,
      h: 3600000,
    };

    const delay = value * multiplier[unit];

    if (delay > 86400000 || value <= 0) {
      return sock.sendMessage(sender, {
        text: "❌ Reminder must be between 1 second and 24 hours.",
      });
    }

    await sock.sendMessage(sender, {
      text: `🔔 Reminder set!\n\n📝 ${reminder}\n⏳ ${time}`,
    });

    setTimeout(async () => {
      try {
        await sock.sendMessage(sender, {
          text: `🔔 *REMINDER*\n\n📝 ${reminder}`,
        });
      } catch (error) {
        console.error("Reminder error:", error);
      }
    }, delay);
  },
};
