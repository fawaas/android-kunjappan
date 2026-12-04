import { generateWAMessageFromContent, proto } from "@whiskeysockets/baileys";

export async function testProtoButtons(sock, jid) {
  try {
    console.log("🚀 Sending native buttons without view-once wrapper...");

    const content = proto.Message.fromObject({
      messageContextInfo: {},
      interactiveMessage: {
        body: {
          text: "🤖 ANDROID KUNJAPPAN\n\nChoose an option:",
        },
        footer: {
          text: "Native Button Test",
        },
        nativeFlowMessage: {
          messageVersion: 1,
          messageParamsJson: "{}",
          buttons: [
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
      },
    });

    const generated = generateWAMessageFromContent(jid, content, {
      userJid: sock.user.id,
    });

    console.log("GENERATED MESSAGE:");
    console.dir(generated.message, { depth: 10 });

    const result = await sock.relayMessage(jid, generated.message, {
      messageId: generated.key.id,
    });

    console.log("✅ PROTO TEST RELAY ID:", generated.key.id);
    console.log("RELAY RESULT:", result);
  } catch (error) {
    console.error("❌ PROTO TEST ERROR:", error);
  }
}
