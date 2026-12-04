const axios = require("axios");

module.exports = {
  name: "news",
  description: "Get latest news headlines",

  execute: async (sock, sender, args, message) => {
    const topic = args.join(" ") || "India";

    try {
      const url = `https://news.google.com/rss/search?q=${encodeURIComponent(topic)}&hl=en-IN&gl=IN&ceid=IN:en`;

      const response = await axios.get(url);

      const xml = response.data;
      const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];

      const headlines = items.slice(0, 5).map((item, index) => {
        const title = item
          .match(/<title>([\s\S]*?)<\/title>/)?.[1]
          ?.replace(/<!\[CDATA\[(.*?)\]\]>/g, "$1")
          ?.replace(/&amp;/g, "&")
          ?.replace(/&quot;/g, '"');

        return `${index + 1}. ${title || "Headline unavailable"}`;
      });

      await sock.sendMessage(sender, {
        text: `📰 *LATEST NEWS: ${topic}*\n\n${headlines.join("\n\n") || "No headlines found."}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Unable to fetch news right now.",
      });
    }
  },
};
