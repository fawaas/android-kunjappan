import fs from "fs";
import path from "path";

const settingsFile = path.resolve("bot/data/antiword.json");

function loadSettings() {
  if (!fs.existsSync(settingsFile)) {
    fs.mkdirSync(path.dirname(settingsFile), { recursive: true });
    fs.writeFileSync(settingsFile, "{}");
  }

  return JSON.parse(fs.readFileSync(settingsFile, "utf8"));
}

export default {
  name: "antiword",
  command: "antiword",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
    }

    const metadata = await sock.groupMetadata(sender);
    const requester = message.key.participant;

    const requesterData = metadata.participants.find((p) => p.id === requester);

    if (!requesterData?.admin) {
      return sock.sendMessage(sender, {
        text: "❌ Only group admins can control antiword!",
      });
    }

    const settings = loadSettings();
    const action = args[0]?.toLowerCase();

    if (action === "on") {
      settings[sender] = true;
      fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 2));

      return sock.sendMessage(sender, {
        text: "🛡️ Antiword enabled!",
      });
    }

    if (action === "off") {
      settings[sender] = false;
      fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 2));

      return sock.sendMessage(sender, {
        text: "🔓 Antiword disabled!",
      });
    }

    return sock.sendMessage(sender, {
      text: `🛡️ ANTIWORD\n\nStatus: ${settings[sender] ? "ON 🟢" : "OFF 🔴"}\n\n.antiword on\n.antiword off`,
    });
  },
};
