const axios = require("axios");

module.exports = {
  name: "tts",
  description: "Convert text to speech",

  execute: async (sock, sender, args, message) => {
    const text = args.join(" ");

    if (!text) {
      return sock.sendMessage(sender, {
        text: "🗣️ Usage: .tts Hello everyone",
      });
    }

    try {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=en&client=tw-ob`;

      const response = await axios.get(url, {
        responseType: "arraybuffer",
      });

      await sock.sendMessage(sender, {
        audio: Buffer.from(response.data),
        mimetype: "audio/mpeg",
        ptt: true,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Text-to-speech failed.",
      });
    }
  },
};
