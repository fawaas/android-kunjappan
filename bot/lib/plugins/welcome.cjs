module.exports = {
  name: "welcome",
  description: "Send a welcome message",

  async execute(sock, sender, args, message) {
    const text = args.join(" ");

    const welcome = text || "🎉 Welcome! Hope you enjoy your stay!";

    await sock.sendMessage(sender, {
      text: `👋 *WELCOME*

${welcome}

🤖 Powered by Android Kunjappan`,
    });
  },
};
