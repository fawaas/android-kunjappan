import helper from "zqbaileys_helper";

const { sendInteractiveMessage } = helper;

export async function testNativeButtons(sock, jid) {
  try {
    console.log("🚀 Testing WhatsApp delivery:", jid);

    // TEST 1: Normal WhatsApp message
    console.log("📤 Sending normal text test...");

    const textResult = await sock.sendMessage(jid, {
      text: "🤖 ANDROID KUNJAPPAN\n\nNormal delivery test successful!",
    });

    console.log("✅ Normal message ID:", textResult?.key?.id);

    // TEST 2: Native interactive buttons
    console.log("📤 Sending native buttons...");

    const buttonResult = await sendInteractiveMessage(
      sock,
      jid,
      {
        text: "🤖 ANDROID KUNJAPPAN\n\nChoose an option:",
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
        mdPatch: false,
      },
    );

    console.log("✅ Native relay ID:", buttonResult?.key?.id);
    console.log("🔍 GENERATED NATIVE MESSAGE:");
    console.dir(buttonResult?.message, { depth: 10 });
    console.log("🔍 SOCKET USER:", sock.user);
    console.log("🔍 SOCKET AUTH ME:", sock.authState?.creds?.me);
  } catch (error) {
    console.error("❌ Test failed:", error);
  }
}
