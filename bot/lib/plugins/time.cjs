module.exports = {
  name: "time",
  description: "Show current time and date",

  execute: async (sock, sender, args, message) => {
    const now = new Date();

    const date = now.toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const time = now.toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    await sock.sendMessage(sender, {
      text: `⏰ *ANDROID KUNJAPPAN*\n\n📅 Date: ${date}\n🕒 Time: ${time}`,
    });
  },
};
