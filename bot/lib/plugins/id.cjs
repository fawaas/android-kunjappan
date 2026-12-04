module.exports = {
  name: "id",
  description: "Show chat ID",

  async execute(sock, sender, args, message) {
    await sock.sendMessage(sender, {
      text: `🆔 *Chat ID:*\n\n${sender}`,
    });
  },
};
