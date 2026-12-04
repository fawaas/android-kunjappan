const axios = require("axios");

module.exports = {
  name: "shorten",
  description: "Shorten a URL",

  execute: async (sock, sender, args, message) => {
    const url = args.join(" ");

    if (!url) {
      return sock.sendMessage(sender, {
        text: "🔗 Usage: .shorten https://example.com",
      });
    }

    try {
      const response = await axios.get(
        `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`,
      );

      await sock.sendMessage(sender, {
        text: `🔗 *SHORTENED URL*\n\n${response.data}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Unable to shorten this URL.",
      });
    }
  },
};
