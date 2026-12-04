const fs = require("fs");
const path = require("path");

module.exports = {
  name: "rules",
  description: "Display group rules",

  execute: async (sock, sender, args, message) => {
    const file = path.join("data", "rules.json");

    let rules = {};

    if (fs.existsSync(file)) {
      rules = JSON.parse(fs.readFileSync(file, "utf8"));
    }

    const groupRules = rules[sender];

    if (!groupRules) {
      return sock.sendMessage(sender, {
        text: "📜 No group rules have been set yet.\nUse .setrules to set them.",
      });
    }

    await sock.sendMessage(sender, {
      text: `📜 *GROUP RULES*\n\n${groupRules}`,
    });
  },
};
