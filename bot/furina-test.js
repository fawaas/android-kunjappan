import zqbaileysHelper from "zqbaileys_helper";
import { jidNormalizedUser } from "@whiskeysockets/baileys";

const { sendInteractiveMessage } = zqbaileysHelper;

export async function testFurinaMenu(sock, jid) {
  try {
    console.log("🚀 Testing native buttons through ZQ helper...");

    const phoneJid = await sock.signalRepository.lidMapping.getPNForLID(jid);

    if (!phoneJid) {
      throw new Error("Could not resolve LID to phone JID");
    }

    const mappedJid = jidNormalizedUser(phoneJid);

    console.log("📱 NORMALIZED DESTINATION:", mappedJid);

    const result = await sendInteractiveMessage(
      sock,
      mappedJid,
      {
        text: "🤖 ANDROID KUNJAPPAN\n\nChoose a command:",
        footer: "Native Button Test",
        interactiveButtons: [
          {
            name: "quick_reply",
            buttonParamsJson: JSON.stringify({
              display_text: "⚡ PING",
              id: ".ping",
            }),
          },
          {
            name: "quick_reply",
            buttonParamsJson: JSON.stringify({
              display_text: "👑 OWNER",
              id: ".owner",
            }),
          },
        ],
      },
      {
        mdPatch: true,
      },
    );

    console.log("✅ HELPER MENU SENT:", result.key?.id);
    console.log("📍 DESTINATION:", result.key?.remoteJid);
  } catch (error) {
    console.error("❌ HELPER MENU ERROR:", error);
  }
}
