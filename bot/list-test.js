export async function testListMessage(sock, sender) {
  await sock.sendMessage(sender, {
    text: "🤖 Android Kunjappan\n\nChoose a category:",
    footer: "ANDROID KUNJAPPAN",
    title: "Bot Menu",
    buttonText: "OPEN MENU",
    sections: [
      {
        title: "Main Menu",
        rows: [
          {
            title: "⚡ Ping",
            description: "Check bot response",
            rowId: ".ping",
          },
          {
            title: "👑 Owner",
            description: "Owner information",
            rowId: ".owner",
          },
          {
            title: "📋 Full Menu",
            description: "Explore bot commands",
            rowId: ".menu",
          },
        ],
      },
    ],
  });
}
