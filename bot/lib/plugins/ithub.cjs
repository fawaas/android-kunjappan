module.exports = {
  name: "github",
  description: "Search GitHub profiles",

  execute: async (sock, sender, args, message) => {
    const username = args[0];

    if (!username) {
      return sock.sendMessage(sender, {
        text: "🐙 Usage: .github username",
      });
    }

    await sock.sendMessage(sender, {
      text: `🐙 *GITHUB PROFILE*\n\n👤 Username: ${username}\n🔗 https://github.com/${username}`,
    });
  },
};
