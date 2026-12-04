import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const warningsFile = path.resolve(__dirname, "../../../bot/data/warnings.json");

export default {
  name: "warnings",
  command: "warnings",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
    }

    const metadata = await sock.groupMetadata(sender);
    const requester = message.key.participant;
    const requesterData = metadata.participants.find((p) => p.id === requester);

    if (!requesterData || !requesterData.admin) {
      return sock.sendMessage(sender, {
        text: "❌ Only group admins can use this command!",
      });
    }

    const target =
      message.message?.extendedTextMessage?.contextInfo?.participant;

    if (!target) {
      return sock.sendMessage(sender, {
        text: "⚠️ Reply to a member's message with .warnings",
      });
    }

    let warnings = {};

    if (fs.existsSync(warningsFile)) {
      warnings = JSON.parse(fs.readFileSync(warningsFile, "utf8"));
    }

    const count = warnings[sender]?.[target] || 0;

    await sock.sendMessage(sender, {
      text: `📊 Warnings for @${target.split("@")[0]}: ${count}`,
      mentions: [target],
    });
  },
};
