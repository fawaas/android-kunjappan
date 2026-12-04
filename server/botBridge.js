
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const botRoot = path.resolve(currentDir, "../bot");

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
