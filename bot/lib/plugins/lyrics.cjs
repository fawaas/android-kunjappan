const axios = require("axios");

module.exports = {
  name: "lyrics",
  description: "Search song lyrics",

  execute: async (sock, sender, args, message) => {
    const query = args.join(" ");

    if (!query) {
      return sock.sendMessage(sender, {
        text: "🎵 Usage: .lyrics song name",
      });
    }

    try {
      const response = await axios.get(
        `https://lrclib.net/api/search?q=${encodeURIComponent(query)}`,
      );

      const data = response.data;

      if (!data.length) {
        return sock.sendMessage(sender, {
          text: "❌ Lyrics not found.",
        });
      }

      const song = data.find((item) => item.plainLyrics) || data[0];

      if (!song.plainLyrics) {
        return sock.sendMessage(sender, {
          text: "❌ No lyrics available for this song.",
        });
      }

      const lyrics = song.plainLyrics.slice(0, 3500);

      await sock.sendMessage(sender, {
        text: `🎵 *${song.trackName || query}*\n👤 ${song.artistName || "Unknown artist"}\n\n${lyrics}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Lyrics search failed.",
      });
    }
  },
};
