/* global process */
import dotenv from "dotenv";

dotenv.config();

export const config = {
  botName: process.env.BOT_NAME || "Android Kunjappan",
  ownerNumber: process.env.OWNER_NUMBER || "",
  prefix: process.env.PREFIX || ".",
  geminiApiKey: process.env.GEMINI_API_KEY || "",
};

if (!config.ownerNumber) {
  console.warn("⚠️ OWNER_NUMBER is not configured in .env");
}
