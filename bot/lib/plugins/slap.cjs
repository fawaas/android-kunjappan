module.exports = {
  name: "slap",
  description: "Playfully slap someone",

  async execute(sock, sender, args, message) {
    const target = args.join(" ");

    if (!target) {
      return sock.sendMessage(sender, {
        text: "👋 Usage: .slap @user\nTag someone to play!",
      });
    }

    await sock.sendMessage(sender, {
      text: `👋 *${target}* got a playful virtual slap! 😂`,
    });
  },
};
