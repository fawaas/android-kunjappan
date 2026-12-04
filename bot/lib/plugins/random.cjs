module.exports = {
  name: "random",
  description: "Generate a random number",

  async execute(sock, sender, args, message) {
    let min = 1;
    let max = 100;

    if (args.length >= 2) {
      min = Number(args[0]);
      max = Number(args[1]);
    }

    if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
      return sock.sendMessage(sender, {
        text: "🎲 Usage: .random 1 100",
      });
    }

    const number = Math.floor(Math.random() * (max - min + 1)) + min;

    await sock.sendMessage(sender, {
      text: `🎲 *RANDOM NUMBER*\n\n${number}\n\nRange: ${min} - ${max}`,
    });
  },
};
