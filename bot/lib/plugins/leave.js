import { config } from "../../config.js";

export default {
  name: "leave",
  command: "leave",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
    }

    const requester = message.key.participant || "";
    const requesterNumber = requester
      .split("@")[0]
      .split(":")[0]
      .replace(/\D/g, "");
    const ownerNumber = String(config.owner || "").replace(/\D/g, "");

    if (!ownerNumber || requesterNumber !== ownerNumber) {
      return sock.sendMessage(sender, {
        text: "❌ Only the bot owner can use this command!",
      });
    }

    await sock.sendMessage(sender, {
      text: "👋 Android Kunjappan is leaving this group...",
    });

    await sock.groupLeave(sender);
  },
};
