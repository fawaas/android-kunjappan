/* global Buffer */
import axios from "axios";
import { config } from "./config.js";
import { askAI } from "./lib/ai.js";
import { loadPlugins } from "./lib/pluginLoader.js";
import fs from "fs";
import path from "path";
import { evaluate } from "mathjs";

const activeChats = new Set();
const plugins = await loadPlugins();

// AI reply helper with WhatsApp typing indicator
async function sendAIReplyWithTyping(sock, sender, prompt) {
  try {
    await sock.sendPresenceUpdate("composing", sender);
    const reply = await askAI(sender, prompt);

    if (reply) {
      await sock.sendMessage(sender, { text: reply });
    }

    return reply;
  } finally {
    await sock.sendPresenceUpdate("paused", sender).catch(() => {});
  }
}

export async function handleMessage(sock, message) {
  const msg = message.message;
  if (!msg) return;

  const text =
    msg.conversation ||
    msg.extendedTextMessage?.text ||
    msg.imageMessage?.caption ||
    msg.videoMessage?.caption ||
    msg.documentMessage?.caption ||
    msg.buttonsResponseMessage?.selectedButtonId ||
    msg.listResponseMessage?.singleSelectReply?.selectedRowId ||
    "";

  if (!text.trim()) return;

  const sender = message.key.remoteJid;
  console.log("📩 RECEIVED:", JSON.stringify(text));
  console.log("🔧 PREFIX:", JSON.stringify(config.prefix));
  console.log("🔍 STARTS WITH PREFIX:", text.startsWith(config.prefix));

  // PROTOBUF NATIVE BUTTON TEST
  if (text.trim().replace(/\s+/g, "") === ".prototest") {
    const { testProtoButtons } = await import("./native-proto-test.js");
    await testProtoButtons(sock, sender);
    return;
  }

  // EXISTING NATIVE BUTTON TEST
  if (text.trim().replace(/\s+/g, "") === ".nativetest") {
    const { testNativeButtons } = await import("./native-test.js");
    await testNativeButtons(sock, sender);
    return;
  }

  if (text.trim().replace(/\s+/g, "") === ".lidcheck") {
    try {
      const pn = await sock.signalRepository.lidMapping.getPNForLID(sender);
      console.log("🔍 LID:", sender);
      console.log("📱 PHONE JID:", pn);
    } catch (error) {
      console.log("❌ LID MAPPING ERROR:", error.message);
    }
    return;
  }

  // FURINA NATIVE MENU TEST
  if (text.trim().replace(/\s+/g, "") === ".furinatest") {
    const { testFurinaMenu } = await import("./furina-test.js");
    await testFurinaMenu(sock, sender);
    return;
  }

  // TEMPORARY LIST TEST
  if (text.trim() === ".listtest") {
    const { testListMessage } = await import("./list-test.js");
    await testListMessage(sock, sender);
    return;
  }

  // ANTI-MASS-MENTION PROTECTION
  if (sender.endsWith("@g.us")) {
    const participant = message.key.participant;

    if (participant) {
      const mentionData =
        message.message?.extendedTextMessage?.contextInfo?.mentionedJid ||
        message.message?.imageMessage?.contextInfo?.mentionedJid ||
        message.message?.videoMessage?.contextInfo?.mentionedJid ||
        [];

      if (mentionData.length >= 5) {
        try {
          const metadata = await sock.groupMetadata(sender);

          const senderData = metadata.participants.find(
            (p) => p.id === participant,
          );

          if (!senderData?.admin) {
            const botNumber = sock.user.id.split(":")[0];

            const botData = metadata.participants.find(
              (p) => p.id.split(":")[0] === botNumber,
            );

            if (botData?.admin) {
              await sock.sendMessage(sender, {
                delete: message.key,
              });
            }

            await sock.sendMessage(sender, {
              text: `🚫 @${participant.split("@")[0]}, mass mentioning is not allowed!`,
              mentions: [participant],
            });
          }
        } catch (error) {
          console.error("Anti-tag error:", error);
        }
      }
    }
  }

  // AUTO CALCULATOR
  if (!message.key.fromMe) {
    const mathText =
      message.message?.conversation ||
      message.message?.extendedTextMessage?.text ||
      "";

    const expression = mathText.trim();

    if (
      /^[\d\s()+\-*/%^.]+$/.test(expression) &&
      /[+\-*/%^]/.test(expression)
    ) {
      try {
        const result = evaluate(expression);

        if (typeof result === "number" && Number.isFinite(result)) {
          await sock.sendMessage(sender, {
            text: `🧮 ${expression} = *${result}*`,
          });
        }
      } catch {
        // Ignore invalid expressions
      }
    }
  }

  // ANTIWORD PROTECTION
  if (sender.endsWith("@g.us")) {
    const antiwordSettingsFile = path.resolve("bot/data/antiword.json");
    const blockedWordsFile = path.resolve("bot/data/blocked-words.json");

    if (
      fs.existsSync(antiwordSettingsFile) &&
      fs.existsSync(blockedWordsFile)
    ) {
      const antiwordSettings = JSON.parse(
        fs.readFileSync(antiwordSettingsFile, "utf8"),
      );

      const blockedWords = JSON.parse(
        fs.readFileSync(blockedWordsFile, "utf8"),
      );

      if (antiwordSettings[sender]) {
        const participant = message.key.participant;
        const metadata = await sock.groupMetadata(sender);

        const senderData = metadata.participants.find(
          (p) => p.id === participant,
        );

        if (!senderData?.admin) {
          const normalizedText = text.toLowerCase();

          const containsBlockedWord = blockedWords.some((word) => {
            const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const regex = new RegExp(`\\b${escaped}\\b`, "i");
            return regex.test(normalizedText);
          });

          if (containsBlockedWord) {
            const botNumber = sock.user.id.split(":")[0];

            const botData = metadata.participants.find(
              (p) => p.id.split(":")[0] === botNumber,
            );

            if (botData?.admin) {
              await sock.sendMessage(sender, {
                delete: message.key,
              });
            }

            await sock.sendMessage(sender, {
              text: `⚠️ @${participant.split("@")[0]}, please follow the group rules.`,
              mentions: [participant],
            });
          }
        }
      }
    }
  }

  // ANTI-FLOOD PROTECTION
  if (sender.endsWith("@g.us")) {
    const spamSettingsFile = path.resolve("bot/data/antispam.json");

    if (fs.existsSync(spamSettingsFile)) {
      const spamSettings = JSON.parse(
        fs.readFileSync(spamSettingsFile, "utf8"),
      );

      if (spamSettings[sender]) {
        const participant = message.key.participant;

        if (participant) {
          const now = Date.now();

          if (!globalThis.floodTracker) {
            globalThis.floodTracker = {};
          }

          const key = `${sender}:${participant}`;

          globalThis.floodTracker[key] = (
            globalThis.floodTracker[key] || []
          ).filter((time) => now - time < 8000);

          globalThis.floodTracker[key].push(now);

          if (globalThis.floodTracker[key].length >= 7) {
            globalThis.floodTracker[key] = [];

            try {
              const metadata = await sock.groupMetadata(sender);

              const userData = metadata.participants.find(
                (p) => p.id === participant,
              );

              const botNumber = sock.user.id.split(":")[0];

              const botData = metadata.participants.find(
                (p) => p.id.split(":")[0] === botNumber,
              );

              if (!userData?.admin) {
                if (botData?.admin) {
                  await sock.sendMessage(sender, {
                    delete: message.key,
                  });

                  await sock.groupParticipantsUpdate(
                    sender,
                    [participant],
                    "remove",
                  );

                  await sock.sendMessage(sender, {
                    text: `🚨 @${participant.split("@")[0]} removed for flooding (7 messages in 8 seconds).`,
                    mentions: [participant],
                  });
                } else {
                  await sock.sendMessage(sender, {
                    text: "⚠️ Flood detected, but I need group admin permission to remove members.",
                  });
                }
              }
            } catch (error) {
              console.error("Anti-flood error:", error);
            }
          }
        }
      }
    }
  }

  // ANTILINK PROTECTION
  if (sender.endsWith("@g.us")) {
    const settingsFile = path.resolve("bot/data/antilink.json");

    if (fs.existsSync(settingsFile)) {
      const settings = JSON.parse(fs.readFileSync(settingsFile, "utf8"));

      if (settings[sender]) {
        const linkRegex =
          /(?:https?:\/\/|www\.|chat\.whatsapp\.com\/|wa\.me\/)\S+/i;

        if (linkRegex.test(text)) {
          const metadata = await sock.groupMetadata(sender);
          const participant = message.key.participant;

          const senderData = metadata.participants.find(
            (p) => p.id === participant,
          );

          if (!senderData?.admin) {
            const botNumber = sock.user.id.split(":")[0];

            const botData = metadata.participants.find(
              (p) => p.id.split(":")[0] === botNumber,
            );

            if (botData?.admin) {
              await sock.sendMessage(sender, {
                delete: message.key,
              });

              await sock.sendMessage(sender, {
                text: `🚫 @${participant.split("@")[0]} links are not allowed in this group!`,
                mentions: [participant],
              });
            }
          }
        }
      }
    }
  }

  // COMMAND HANDLER
  if (text.startsWith(config.prefix)) {
    console.log("🚀 COMMAND DETECTED:", text);

    const commandText = text.slice(config.prefix.length).trim();
    const command = commandText.split(/\s+/)[0].toLowerCase();
    const args = commandText.slice(command.length).trim();

    // PLUGIN COMMANDS - CORRECTED
    const plugin = plugins.get(command);

    if (plugin) {
      try {
        const pluginArgs = args ? args.split(/\s+/).filter(Boolean) : [];

        await plugin.execute(sock, sender, pluginArgs, message, plugins);
      } catch (error) {
        console.error(`❌ Plugin error [${command}]:`, error);

        await sock.sendMessage(sender, {
          text: `❌ The .${command} command failed. Check the bot terminal for details.`,
        });
      }

      return;
    }

    // OWNER
    if (command === "owner") {
      await sock.sendMessage(sender, {
        text: `╭━━━〔 👑 BOT OWNER 〕━━━╮
┃
┃ 👤 Name: Fawas
┃ 📱 Contact: ${config.ownerNumber}
┃ 🤖 Bot: ${config.botName}
┃
╰━━━━━━━━━━━━━━━━━━╯`,
      });
      return;
    }

    // SONG - ONLINE PREVIEW
    if (command === "song") {
      if (!args) {
        await sock.sendMessage(sender, {
          text: "🎵 Song name parayoo!\nExample: .song Aaraadhike",
        });
        return;
      }

      try {
        await sock.sendMessage(sender, {
          text: "🔎 Searching song...",
        });

        const response = await axios.get("https://itunes.apple.com/search", {
          params: {
            term: args,
            entity: "song",
            limit: 5,
          },
          timeout: 15000,
        });

        const results = response.data.results;

        if (!results || results.length === 0) {
          await sock.sendMessage(sender, {
            text: "❌ Song kandilla! Vere name try cheyyu.",
          });
          return;
        }

        const song = results[0];

        const duration = song.trackTimeMillis
          ? `${Math.floor(song.trackTimeMillis / 60000)}:${String(
              Math.floor((song.trackTimeMillis % 60000) / 1000),
            ).padStart(2, "0")}`
          : "Unknown";

        const details = `╭━━━〔 🎵 SONG FOUND 〕━━━╮

🎶 *Title:* ${song.trackName || "Unknown"}
👤 *Artist:* ${song.artistName || "Unknown"}
💿 *Album:* ${song.collectionName || "Unknown"}
⏱️ *Duration:* ${duration}

╰━━━━━━━━━━━━━━━━━━━━━━╯`;

        if (song.artworkUrl100) {
          await sock.sendMessage(sender, {
            image: { url: song.artworkUrl100 },
            caption: details,
          });
        } else {
          await sock.sendMessage(sender, {
            text: details,
          });
        }

        if (!song.previewUrl) {
          await sock.sendMessage(sender, {
            text: "❌ Audio preview unavailable for this song.",
          });
          return;
        }

        await sock.sendMessage(sender, {
          text: "🎧 Sending audio preview...",
        });

        const audioResponse = await axios.get(song.previewUrl, {
          responseType: "arraybuffer",
          timeout: 30000,
        });

        await sock.sendMessage(sender, {
          audio: Buffer.from(audioResponse.data),
          mimetype: "audio/mp4",
          fileName: `${song.trackName || "song"}.m4a`,
        });
      } catch (error) {
        console.log("SONG ERROR:", error.message);

        await sock.sendMessage(sender, {
          text: "❌ Song search failed! Try again later.",
        });
      }

      return;
    }

    // GROUP INFO
    if (command === "groupinfo") {
      if (!sender.endsWith("@g.us")) {
        await sock.sendMessage(sender, {
          text: "❌ Ee command group-il mathram work cheyyum!",
        });
        return;
      }

      const metadata = await sock.groupMetadata(sender);

      await sock.sendMessage(sender, {
        text: `╭━━━〔 📊 GROUP INFO 〕━━━╮
┃
┃ 📛 Name: ${metadata.subject}
┃ 👥 Members: ${metadata.participants.length}
┃ 🆔 Group ID: ${sender}
┃
╰━━━━━━━━━━━━━━━━━━╯`,
      });
      return;
    }

    // ASK
    if (command === "ask") {
      activeChats.add(sender);

      await sock.sendMessage(sender, {
        text: "🤖 Kunjappan chat mode ON! Enth venelum chodicho moné 😂\n\n🛑 Chat niruthan .stop",
      });

      if (args) {
        await sendAIReplyWithTyping(sock, sender, args);
      }
      return;
    }

    // STOP
    if (command === "stop") {
      activeChats.delete(sender);

      await sock.sendMessage(sender, {
        text: "😴 Kunjappan chat mode OFF! Vilichaal njan varam.",
      });
      return;
    }

    return;
  }

  // NORMAL AI MESSAGES
  if (activeChats.has(sender)) {
    await sendAIReplyWithTyping(sock, sender, text);
  }
}
