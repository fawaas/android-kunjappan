module.exports = {
  name: "password",
  description: "Generate a random password",

  execute: async (sock, sender, args, message) => {
    const length = Math.min(Math.max(parseInt(args[0]) || 12, 8), 64);

    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    for (let i = 0; i < length; i++) {
      password += chars[Math.floor(Math.random() * chars.length)];
    }

    await sock.sendMessage(sender, {
      text: `🔐 *PASSWORD GENERATOR*\n\n\`${password}\`\n\n📏 Length: ${length} characters`,
    });
  },
};
