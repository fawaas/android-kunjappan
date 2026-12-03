import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const botRoot = "/Users/muhammedfawass/whatsapp-bot";

const requireFromBot = createRequire(path.join(botRoot, "package.json"));

// Load the original bot's environment before importing its modules.
requireFromBot("dotenv").config({
  path: path.join(botRoot, ".env"),
});

let handlerPromise;

async function getBotHandler() {
  if (!handlerPromise) {
    handlerPromise = import(
      pathToFileURL(path.join(botRoot, "handler.js")).href
    ).then((module) => module.handleMessage);
  }

  return handlerPromise;
}

export async function attachBotHandler(socket, accountId) {
  const handleMessage = await getBotHandler();

  socket.ev.on("messages.upsert", async ({ messages, type }) => {
    console.log("📩 WHATSAPP EVENT:", type, messages?.length);
    if (type !== "notify") return;

    for (const message of messages) {
      if (!message.message) continue;
      if (message.key.fromMe) continue;
      if (message.key.remoteJid === "status@broadcast") continue;

      try {
        await handleMessage(socket, message);
      } catch (error) {
        console.error(`Kunjappan handler error (${accountId}):`, error);
      }
    }
  });

  console.log(`🤖 Kunjappan bot attached to account ${accountId}`);
}
