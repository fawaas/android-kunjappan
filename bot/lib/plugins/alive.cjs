module.exports = {
  name: "alive",
  command: "alive",

  async execute(sock, sender) {
    await sock.sendMessage(sender, {
      text: "🤖 Android Kunjappan alive aanu, moné!",
    });
  },
};
