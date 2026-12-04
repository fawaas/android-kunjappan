const axios = require("axios");

module.exports = {
  name: "screenshot",
  description: "Capture a webpage screenshot",

  execute: async (sock, sender, args, message) => {
    const url = args.join(" ");

    if (!url) {
      return sock.sendMessage(sender, {
        text: "📸 Usage: .screenshot https://google.com",
      });
    }

    try {
      const api = `https://image.thum.io/get/width/1200/crop/800/${url}`;

      const response = await axios.get(api, {
        responseType: "arraybuffer",
      });

      await sock.sendMessage(sender, {
        image: Buffer.from(response.data),
        caption: `📸 *Webpage Screenshot*\n${url}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Unable to capture webpage.",
      });
    }
  },
};
