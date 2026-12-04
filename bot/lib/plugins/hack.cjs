module.exports = {
  name: "hack",
  description: "Hacker-style simulation",

  execute: async (sock, sender, args, message) => {
    await sock.sendMessage(sender, {
      text: `💻 *INITIALIZING...*\n\n> Connecting to server...\n> Bypassing firewall...\n> Accessing database...\n> Decrypting files...\n> Access granted! 🔓\n\n😎 *Just a simulation!*`,
    });
  },
};
