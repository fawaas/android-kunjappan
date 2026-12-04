module.exports = {
  name: "choose",
  description: "Choose randomly between options",

  execute: async (sock, sender, args, message) => {
    const options = args
      .join(" ")
      .split("|")
      .map((item) => item.trim())
      .filter(Boolean);

    if (options.length < 2) {
      return sock.sendMessage(sender, {
        text: "🎯 Usage: .choose Tea | Coffee",
      });
    }

    const choice = options[Math.floor(Math.random() * options.length)];

    await sock.sendMessage(sender, {
      text: `🎯 *MY CHOICE*\n\n${choice}`,
    });
  },
};
