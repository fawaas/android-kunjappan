module.exports = {
  name: "calc",
  description: "Calculate mathematical expressions",

  async execute(sock, sender, args, message) {
    const { evaluate } = await import("mathjs");

    const expression = args.join(" ");

    if (!expression) {
      return sock.sendMessage(sender, {
        text: "🧮 Usage: .calc 25 * 5\n\nExamples:\n.calc sqrt(144)\n.calc 2^10\n.calc sin(30 deg)",
      });
    }

    try {
      const result = evaluate(expression);

      await sock.sendMessage(sender, {
        text: `🧮 *CALCULATOR*\n\n📥 ${expression}\n📤 *${result}*`,
      });
    } catch {
      await sock.sendMessage(sender, {
        text: "❌ Invalid mathematical expression.",
      });
    }
  },
};
