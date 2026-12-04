module.exports = {
  name: "tictactoe",
  description: "Tic Tac Toe game",

  execute: async (sock, sender, args, message) => {
    const board = ["❌", "⭕", "❌", "⭕", "❌", "⭕", "❌", "⭕", "❌"];

    const text = `
🎮 *TIC TAC TOE*

${board[0]} | ${board[1]} | ${board[2]}
─────────
${board[3]} | ${board[4]} | ${board[5]}
─────────
${board[6]} | ${board[7]} | ${board[8]}

😄 Just a demo board!
`;

    await sock.sendMessage(sender, {
      text,
    });
  },
};
