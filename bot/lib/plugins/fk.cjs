module.exports = {
  name: "afk",
  description: "Set an AFK status",

  async execute(sock, sender, args, message) {
    const fs = require("fs");
    const path = require("path");

    const file = path.join(process.cwd(), "data", "afk.json");

    if (!fs.existsSync(path.dirname(file))) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
    }

    let data = {};
    if (fs.existsSync(file)) {
      data = JSON.parse(fs.readFileSync(file, "utf8"));
    }

    const reason = args.join(" ") || "Away right now";

    data[sender] = {
      reason,
      time: Date.now(),
    };

    fs.writeFileSync(file, JSON.stringify(data, null, 2));

    await sock.sendMessage(sender, {
      text: `💤 *AFK enabled!*\n\n📝 Reason: ${reason}`,
    });
  },
};
