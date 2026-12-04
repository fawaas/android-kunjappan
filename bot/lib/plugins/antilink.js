import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const settingsFile = path.resolve(__dirname, "../../../bot/data/antilink.json");

function loadSettings() {
  if (!fs.existsSync(settingsFile)) {
    fs.mkdirSync(path.dirname(settingsFile), { recursive: true });
    fs.writeFileSync(settingsFile, "{}");
  }

  return JSON.parse(fs.readFileSync(settingsFile, "utf8"));
}

function saveSettings(data) {
  fs.writeFileSync(settingsFile, JSON.stringify(data, null, 2));
}

export default {
  name: "antilink",
  command: "antilink",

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
        text: "❌ Only group admins can control antilink!",
      });
    }

    const settings = loadSettings();
    const action = args[0]?.toLowerCase();

    if (action === "on") {
      settings[sender] = true;
      saveSettings(settings);

      return sock.sendMessage(sender, {
        text: "🔒 Antilink setting enabled!",
      });
    }

    if (action === "off") {
      settings[sender] = false;
      saveSettings(settings);

      return sock.sendMessage(sender, {
        text: "🔓 Antilink setting disabled!",
      });
    }

    return sock.sendMessage(sender, {
      text: `🔗 ANTILINK\n\nStatus: ${settings[sender] ? "ON 🟢" : "OFF 🔴"}\n\nCommands:\n.antilink on\n.antilink off`,
    });
  },
};
