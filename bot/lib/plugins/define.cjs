const axios = require("axios");

module.exports = {
  name: "define",
  description: "Find word meanings",

  execute: async (sock, sender, args, message) => {
    const word = args.join(" ");

    if (!word) {
      return sock.sendMessage(sender, {
        text: "📖 Usage: .define serendipity",
      });
    }

    try {
      const response = await axios.get(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,
      );

      const data = response.data[0];
      const meaning = data.meanings?.[0];
      const definition = meaning?.definitions?.[0]?.definition;

      await sock.sendMessage(sender, {
        text: `📖 *DICTIONARY*\n\n🔤 Word: ${data.word}\n🏷️ Type: ${meaning?.partOfSpeech || "Unknown"}\n\n📝 Meaning:\n${definition || "Meaning unavailable"}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Word not found.",
      });
    }
  },
};
