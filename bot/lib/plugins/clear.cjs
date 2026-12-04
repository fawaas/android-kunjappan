module.exports = {
  name: "clear",
  description: "Delete bot's reply",

  async execute(sock, sender, args, message) {
    const sent = await sock.sendMessage(sender, {
      text: "🧹 Message cleared soon...",
    });

    setTimeout(async () => {
      try {
        await sock.sendMessage(sender, {
          delete: sent.key,
        });
      } catch (err) {
        console.log("Clear error:", err);
      }
    }, 5000);
  },
};
