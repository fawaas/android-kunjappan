const axios = require("axios");

module.exports = {
  name: "qr",
  description: "Generate QR codes",

  execute: async (sock, sender, args, message) => {
    const text = args.join(" ");

    if (!text) {
      return sock.sendMessage(sender, {
        text: "📱 Usage: .qr Hello World\n\nOr: .qr https://google.com",
      });
    }

    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}`;

      const response = await axios.get(url, {
        responseType: "arraybuffer",
      });

      await sock.sendMessage(sender, {
        image: Buffer.from(response.data),
        caption: `📱 *QR Code Generated*\n\n${text}`,
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: "❌ Failed to generate QR code.",
      });
    }
  },
};
