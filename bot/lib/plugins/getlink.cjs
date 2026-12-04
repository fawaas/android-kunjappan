module.exports = {
  name: "getlink",
  description: "Get group invite link",

  execute: async (sock, sender, args, message) => {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "This command works only in groups.",
      });
    }

    try {
      const inviteCode = await sock.groupInviteCode(sender);

      await sock.sendMessage(sender, {
        text: `🔗 *Group Invite Link*\n\nhttps://chat.whatsapp.com/${inviteCode}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Unable to fetch invite link. Make sure the bot has permission.",
      });
    }
  },
};
