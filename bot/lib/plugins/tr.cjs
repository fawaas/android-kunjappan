const axios = require("axios");

module.exports = {
  name: "tr",
  description: "Translate text",

  execute: async (sock, sender, args, message) => {
    const text = args.join(" ");

    if (!text) {
      return sock.sendMessage(sender, {
        text: "🌍 Usage: .tr en Hello\n\nExample: .tr ml Hello",
      });
    }

    const lang = args[0];
    const input = args.slice(1).join(" ");

    if (!input) {
      return sock.sendMessage(sender, {
        text: "Please enter text to translate.",
      });
    }

    try {
      const url = "https://translate.googleapis.com/translate_a/single";

      const response = await axios.get(url, {
        params: {
          client: "gtx",
          sl: "auto",
          tl: lang,
          dt: "t",
          q: input,
        },
      });

      const translated = response.data[0].map((item) => item[0]).join("");

      await sock.sendMessage(sender, {
        text: `🌍 *TRANSLATION*\n\n📝 ${input}\n\n🔄 ${translated}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Translation failed.",
      });
    }
  },
};
