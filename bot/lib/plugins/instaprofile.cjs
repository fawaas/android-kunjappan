module.exports = {
  name: "instaprofile",
  description: "Instagram public profile information",

  async execute(sock, sender, args) {
    const username = Array.isArray(args)
      ? args[0]?.replace(/^@/, "")
      : String(args || "")
          .trim()
          .replace(/^@/, "");

    if (!username || !/^[a-zA-Z0-9._]{1,30}$/.test(username)) {
      return sock.sendMessage(sender, {
        text: "👤 Usage: .instaprofile username\n\nExample: .instaprofile instagram",
      });
    }

    await sock.sendMessage(sender, {
      text:
        `╭━━〔 📸 INSTAGRAM PROFILE 〕━━╮\n\n` +
        `👤 Username: @${username}\n` +
        `🔗 Profile: https://www.instagram.com/${username}/\n\n` +
        `ℹ️ This command provides a profile link only. ` +
        `Private profile details and follower statistics are not available here.\n` +
        `╰━━━━━━━━━━━━━━━━━━╯`,
    });
  },
};
