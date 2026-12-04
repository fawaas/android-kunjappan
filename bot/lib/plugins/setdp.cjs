const baileys = require("@whiskeysockets/baileys");

module.exports = {
  name: "setdp",
  command: "setdp",
  aliases: ["fullpp", "setprofilepic"],

  async execute(sock, sender, args, message) {
    try {
      // Load owner configuration
      const imported = await import("../../config.js");
      const config = imported.default || imported;

      const ownerNumber = String(
        config.ownerNumber || process.env.OWNER_NUMBER || "",
      ).replace(/\D/g, "");

      if (!ownerNumber) {
        throw new Error("OWNER_NUMBER is missing in .env");
      }

      // Check owner identity
      let senderJid =
        message.key.participant || message.key.remoteJid || sender;

      if (senderJid.endsWith("@lid")) {
        try {
          const mapped =
            await sock.signalRepository?.lidMapping?.getPNForLID?.(senderJid);

          if (mapped) senderJid = mapped;
        } catch (error) {
          console.log("LID lookup:", error.message);
        }
      }

      const senderNumber = senderJid
        .split("@")[0]
        .split(":")[0]
        .replace(/\D/g, "");

      if (!message.key.fromMe && senderNumber !== ownerNumber) {
        return sock.sendMessage(sender, {
          text: "❌ Ee command owner-in mathram aanu 😎",
        });
      }

      // Get replied image
      const context = message.message?.extendedTextMessage?.contextInfo;

      const quotedMessage = context?.quotedMessage;

      if (!quotedMessage || !context?.stanzaId) {
        return sock.sendMessage(sender, {
          text:
            "📸 *KUNJAPPAN FULL DP*\n\n" +
            "1. Send an image.\n" +
            "2. Reply to that image with `.fullpp` or `.setdp`.\n\n" +
            "Njan DP update cheyyam! 😎",
        });
      }

      // Check image, including supported wrappers
      function getImage(msg) {
        let current = msg;

        while (current) {
          if (current.imageMessage) {
            return current.imageMessage;
          }

          current =
            current.ephemeralMessage?.message ||
            current.viewOnceMessage?.message ||
            current.viewOnceMessageV2?.message ||
            current.viewOnceMessageV2Extension?.message;

          if (!current) break;
        }

        return null;
      }

      if (!getImage(quotedMessage)) {
        return sock.sendMessage(sender, {
          text: "❌ Image-inodu reply cheyyanam bro!",
        });
      }

      await sock.sendMessage(sender, {
        text: "⏳ Kunjappan DP update cheyyunnu... 📸",
      });

      // Reconstruct the quoted Baileys message
      const quotedKey = {
        remoteJid: message.key.remoteJid,
        id: context.stanzaId,
        fromMe: false,
      };

      if (context.participant) {
        quotedKey.participant = context.participant;
      }

      const quoted = {
        key: quotedKey,
        message: quotedMessage,
      };

      // Download original image
      const downloadMediaMessage = baileys.downloadMediaMessage;

      if (!downloadMediaMessage) {
        throw new Error("Baileys media downloader unavailable");
      }

      const buffer = await downloadMediaMessage(
        quoted,
        "buffer",
        {},
        {
          logger: console,
          reuploadRequest: sock.updateMediaMessage,
        },
      );

      if (!Buffer.isBuffer(buffer) || !buffer.length) {
        throw new Error("Image download failed");
      }

      // Upload the image as the bot profile picture
      await sock.updateProfilePicture(sock.user.id, buffer);

      await sock.sendMessage(sender, {
        text:
          "✅ *KUNJAPPAN DP UPDATED!*\n\n" + "Puthiya look engane und? 😂❤️",
      });

      console.log("✅ Kunjappan profile picture updated");
    } catch (error) {
      console.error("SETDP ERROR:", error);

      await sock.sendMessage(sender, {
        text: "❌ DP update failed!\n\n" + `Reason: ${error.message}`,
      });
    }
  },
};
