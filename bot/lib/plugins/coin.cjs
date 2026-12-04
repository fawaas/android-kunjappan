module.exports = {
  name: "coin",
  description: "Flip a coin",

  execute: async (sock, sender, args, message) => {
    const result = Math.random() < 0.5 ? "🪙 HEADS" : "🪙 TAILS";

    await sock.sendMessage(sender, {
      text: `🪙 *COIN FLIP*\n\n${result}`,
    });
  },
};
