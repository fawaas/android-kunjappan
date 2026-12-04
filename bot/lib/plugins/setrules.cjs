const fs = require("fs");
const path = require("path");

module.exports = {
  name: "setrules",
  description: "Set group rules",

  execute: async (sock, sender, args, message) => {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "This command works only in groups.",
      });
    }

    if (!args.length) {
      return sock.sendMessage(sender, {
        text: "Usage: .setrules Your group rules here",
      });
    }

    const file = path.join("data", "rules.json");
    let rules = {};

    if (fs.existsSync(file)) {
      rules = JSON.parse(fs.readFileSync(file));
    }

    rules[sender] = args.join(" ");

    fs.writeFileSync(file, JSON.stringify(rules, null, 2));

    await sock.sendMessage(sender, {
      text: "✅ Group rules updated successfully!",
    });
  },
};
