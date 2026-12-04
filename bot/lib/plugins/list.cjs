module.exports = {
  name: "list",
  description: "Create a formatted list",

  execute: async (sock, sender, args, message) => {
    const items = args
      .join(" ")
      .split("|")
      .map((item) => item.trim())
      .filter(Boolean);

    if (!args.length) {
      return sock.sendMessage(sender, {
        text: "📋 Usage: .list item1 | item2 | item3",
      });
    }

    const formatted = items
      .map((item, index) => `${index + 1}. ${item}`)
      .join("\n");

    await sock.sendMessage(sender, {
      text: `📋 *YOUR LIST*\n\n${formatted}`,
    });
  },
};
