module.exports = {
  name: "ascii",
  description: "Create a simple ASCII text banner",

  async execute(sock, sender, args, message) {
    const text = args.join(" ");

    if (!text) {
      return sock.sendMessage(sender, {
        text: "📝 Usage: .ascii Hello",
      });
    }

    const banner = `
╔════════════════════╗
║   ${text.toUpperCase()}   ║
╚════════════════════╝
`;

    await sock.sendMessage(sender, {
      text: banner,
    });
  },
};
