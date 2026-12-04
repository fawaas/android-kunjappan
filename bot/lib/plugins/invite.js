export default {
  name: "invite",
  command: "invite",

  async execute(sock, sender) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
    }

    // Generate group invite link
    const code = await sock.groupInviteCode(sender);

    await sock.sendMessage(sender, {
      text: `🔗 *Group Invite Link*\n\nhttps://chat.whatsapp.com/${code}`,
    });
  },
};
