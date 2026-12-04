module.exports = {
  name: "broadcast",
  description: "Send a message to all bot groups (owner only)",

  async execute(sock, sender, args, message) {
    const config = require("../../config");

    const owner = config.owner;

    if (!sender.endsWith("@s.whatsapp.net") || sender.split("@")[0] !== owner) {
      return sock.sendMessage(sender, {
        text: "❌ Owner only command.",
      });
    }

    const text = args.join(" ");

    if (!text) {
      return sock.sendMessage(sender, {
        text: "Usage: .broadcast Your message",
      });
    }

    const groups = await sock.groupFetchAllParticipating();
    const groupIds = Object.keys(groups);

    let sent = 0;

    for (const groupId of groupIds) {
      try {
        await sock.sendMessage(groupId, {
          text: `📢 *BROADCAST*\n\n${text}`,
        });
        sent++;
      } catch (e) {
        console.log("Broadcast failed:", groupId);
      }
    }

    await sock.sendMessage(sender, {
      text: `✅ Broadcast sent to ${sent} groups.`,
    });
  },
};
