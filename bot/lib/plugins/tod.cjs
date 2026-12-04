module.exports = {
  name: "tod",
  description: "Show today's date and time",

  async execute(sock, sender, args, message) {
    const now = new Date();

    const date = now.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const time = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    await sock.sendMessage(sender, {
      text: `📅 *TODAY*\n\n🗓️ ${date}\n⏰ ${time}`,
    });
  },
};
