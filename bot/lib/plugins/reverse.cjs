module.exports = {
  name: "reverse",
  description: "Reverse a text message",

  execute: async (sock, sender, args, message) => {
    const text = args.join(" ");

    if (!text) {
      return sock.sendMessage(sender, {
        text: "Usage: .reverse Hello World",
      });
    }

    const reversed = [...text].reverse().join("");

    await sock.sendMessage(sender, {
      text: `🔄 *Reversed Text*\n\n${reversed}`,
    });
  },
};
