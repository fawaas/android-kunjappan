import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const warningsFile = path.resolve(__dirname, "../../../bot/data/warnings.json");

export default {
  name: "resetwarn",
  command: "resetwarn",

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
        text: "❌ Only group admins can reset warnings!",
      });
    }

    const target =
      message.message?.extendedTextMessage?.contextInfo?.participant;

    if (!target) {
      return sock.sendMessage(sender, {
        text: "⚠️ Reply to a member's message with .resetwarn",
      });
    }

    if (!fs.existsSync(warningsFile)) {
      return sock.sendMessage(sender, {
        text: "ℹ️ No warning records found!",
      });
    }

    const warnings = JSON.parse(fs.readFileSync(warningsFile, "utf8"));

    if (!warnings[sender]?.[target]) {
      return sock.sendMessage(sender, {
        text: "ℹ️ This member has no warnings!",
      });
    }

    delete warnings[sender][target];

    if (Object.keys(warnings[sender]).length === 0) {
      delete warnings[sender];
    }

    fs.writeFileSync(warningsFile, JSON.stringify(warnings, null, 2));

    await sock.sendMessage(sender, {
      text: `✅ Warnings reset for @${target.split("@")[0]}!`,
      mentions: [target],
    });
  },
};
