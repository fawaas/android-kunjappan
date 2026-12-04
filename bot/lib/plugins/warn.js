import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../bot/data");
const warningsFile = path.join(dataDir, "warnings.json");

function loadWarnings() {
  if (!fs.existsSync(warningsFile)) {
    fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(warningsFile, "{}");
  }

  return JSON.parse(fs.readFileSync(warningsFile, "utf8"));
}

function saveWarnings(data) {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(warningsFile, JSON.stringify(data, null, 2));
}

export default {
  name: "warn",
  command: "warn",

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
        text: "❌ Only group admins can issue warnings!",
      });
    }

    const target =
      message.message?.extendedTextMessage?.contextInfo?.participant;

    if (!target) {
      return sock.sendMessage(sender, {
        text: "⚠️ Reply to a member's message with .warn",
      });
    }

    const targetData = metadata.participants.find((p) => p.id === target);

    if (!targetData) {
      return sock.sendMessage(sender, {
        text: "❌ Member not found!",
      });
    }

    if (targetData.admin) {
      return sock.sendMessage(sender, {
        text: "❌ You cannot warn a group admin!",
      });
    }

    const warnings = loadWarnings();

    if (!warnings[sender]) warnings[sender] = {};
    if (!warnings[sender][target]) warnings[sender][target] = 0;

    warnings[sender][target] += 1;

    const count = warnings[sender][target];

    saveWarnings(warnings);

    await sock.sendMessage(sender, {
      text: `⚠️ @${target.split("@")[0]} has received a warning!\n\n📊 Total warnings: ${count}\n\nPlease follow the group rules.`,
      mentions: [target],
    });
  },
};
