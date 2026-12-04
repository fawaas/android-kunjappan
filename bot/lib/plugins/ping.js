export default {
  name: "ping",
  command: "ping",

  async execute(sock, sender) {
    await sock.sendMessage(sender, {
      text: "🏓 Pong!",
    });
  },
};
