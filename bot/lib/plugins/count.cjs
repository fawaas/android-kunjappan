module.exports = {
  name: "count",
  description: "Count words and characters",

  execute: async (sock, sender, args, message) => {
    const text = args.join(" ");

    if (!text) {
      return sock.sendMessage(sender, {
        text: "🔢 Usage: .count Hello world",
      });
    }

    const words = text.trim().split(/\s+/).length;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, "").length;

    await sock.sendMessage(sender, {
      text: `🔢 *TEXT STATISTICS*\n\n📝 Words: ${words}\n🔤 Characters: ${characters}\n🚫 Characters (without spaces): ${charactersNoSpaces}`,
    });
  },
};
