const axios = require("axios");

module.exports = {
  name: "speed",
  description: "Check website response speed",

  execute: async (sock, sender, args, message) => {
    const url = args[0] || "https://google.com";

    try {
      const start = Date.now();

      await axios.get(url, {
        timeout: 10000,
      });

      const elapsed = Date.now() - start;

      await sock.sendMessage(sender, {
        text: `🚀 *RESPONSE SPEED*\n\n🌐 URL: ${url}\n⚡ Response: ${elapsed} ms`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ URL check failed. Use a valid URL starting with https://",
      });
    }
  },
};
