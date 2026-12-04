const axios = require("axios");

module.exports = {
  name: "movie",
  description: "Search for movies",

  execute: async (sock, sender, args, message) => {
    const query = args.join(" ");

    if (!query) {
      return sock.sendMessage(sender, {
        text: "🎬 Usage: .movie Interstellar",
      });
    }

    try {
      const response = await axios.get(
        `https://v2.sg.media-imdb.com/suggestion/${query[0].toLowerCase()}/${encodeURIComponent(query)}.json`,
      );

      const data = response.data.d || [];
      const movie = data.find(
        (item) => item.qid === "movie" || item.qid === "tvSeries",
      );

      if (!movie) {
        return sock.sendMessage(sender, {
          text: "❌ No movie found.",
        });
      }

      await sock.sendMessage(sender, {
        text: `🎬 *MOVIE SEARCH*\n\n🎞️ Title: ${movie.l}\n📅 Year: ${movie.y || "Unknown"}\n⭐ IMDb: ${movie.id ? `https://www.imdb.com/title/${movie.id}/` : "Unavailable"}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Movie search failed.",
      });
    }
  },
};
