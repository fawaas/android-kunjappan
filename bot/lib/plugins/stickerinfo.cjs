module.exports = {
  name: "stickerinfo",
  description: "Show sticker information",

  async execute(sock, sender, args, message) {
    const quoted =
      message.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const sticker = message.message?.stickerMessage || quoted?.stickerMessage;

    if (!sticker) {
      return sock.sendMessage(sender, {
        text: "🧩 Reply to a sticker with .stickerinfo",
      });
    }

    const text = `
🧩 *STICKER INFO*

📦 *Type:* WhatsApp Sticker
🎨 *Animated:* ${sticker.isAnimated ? "Yes" : "No"}
🎭 *Pack:* ${sticker.packName || "Unknown"}
👤 *Author:* ${sticker.packAuthor || "Unknown"}
`;

    await sock.sendMessage(sender, { text });
  },
};
