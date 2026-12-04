const sharp = require("sharp");

module.exports = {
  name: "sticker",
  description: "Convert an image into a WhatsApp sticker",

  async execute(sock, sender, args, message) {
    try {
      // Load Baileys media downloader
      const { downloadMediaMessage } = await import("@whiskeysockets/baileys");

      const quoted = message.message?.extendedTextMessage?.contextInfo;

      const quotedMessage = quoted?.quotedMessage;

      const imageMessage =
        message.message?.imageMessage || quotedMessage?.imageMessage;

      if (!imageMessage) {
        await sock.sendMessage(sender, {
          text: "🖼️ Send an image or reply to an image with .sticker",
        });
        return;
      }

      let mediaMessage = message;

      // Handle quoted images
      if (!message.message?.imageMessage) {
        mediaMessage = {
          key: {
            remoteJid: quoted.remoteJid || sender,
            id: quoted.stanzaId,
            participant: quoted.participant,
            fromMe: false,
          },
          message: {
            imageMessage,
          },
        };
      }

      const buffer = await downloadMediaMessage(
        mediaMessage,
        "buffer",
        {},
        {
          logger: console,
          reuploadRequest: sock.updateMediaMessage,
        },
      );

      const stickerBuffer = await sharp(buffer)
        .resize(512, 512, {
          fit: "contain",
          background: {
            r: 0,
            g: 0,
            b: 0,
            alpha: 0,
          },
        })
        .webp()
        .toBuffer();

      await sock.sendMessage(sender, {
        sticker: stickerBuffer,
      });

      console.log("✅ Sticker created successfully");
    } catch (error) {
      console.error("Sticker error:", error);

      await sock.sendMessage(sender, {
        text: "❌ Failed to create sticker. Check terminal for details.",
      });
    }
  },
};
