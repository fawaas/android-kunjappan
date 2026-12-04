module.exports = {
  name: "dice",
  description: "Roll a dice",

  execute: async (sock, sender, args, message) => {
    const result = Math.floor(Math.random() * 6) + 1;

    const dice = {
      1: "⚀",
      2: "⚁",
      3: "⚂",
      4: "⚃",
      5: "⚄",
      6: "⚅",
    };

    await sock.sendMessage(sender, {
      text: `🎲 *DICE ROLL*\n\n${dice[result]}  *${result}*`,
    });
  },
};
