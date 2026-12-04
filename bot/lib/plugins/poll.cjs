module.exports = {
  name: "poll",
  description: "Create a WhatsApp poll",

  async execute(sock, sender, args, message) {
    const input = args.join(" ");
    const parts = input.split("|").map((p) => p.trim());

    if (parts.length < 3) {
      return sock.sendMessage(sender, {
        text: "📊 Usage:\n.poll Question | Option 1 | Option 2",
      });
    }

    const question = parts[0];
    const options = parts.slice(1);

    if (options.length < 2 || options.length > 12) {
      return sock.sendMessage(sender, {
        text: "❌ A poll needs 2–12 options.",
      });
    }

    await sock.sendMessage(sender, {
      poll: {
        name: question,
        values: options,
        selectableCount: 1,
      },
    });
  },
};
