const axios = require("axios");

module.exports = {
  name: "wiki",
  description: "Search Wikipedia",

  execute: async (sock, sender, args, message) => {
    const query = args.join(" ");

    if (!query) {
      return sock.sendMessage(sender, {
        text: "📚 Usage: .wiki Artificial Intelligence",
      });
    }

    try {
      const response = await axios.get(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`,
      );

      const data = response.data;

      await sock.sendMessage(sender, {
        text: `📚 *WIKIPEDIA*\n\n*${data.title}*\n\n${data.extract}\n\n🔗 ${data.content_urls?.desktop?.page || ""}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ No Wikipedia result found.",
      });
    }
  },
};
