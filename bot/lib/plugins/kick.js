export default {
  name: "kick",
  command: "kick",

  async execute(sock, sender, args, message) {
    if (!sender.endsWith("@g.us")) {
      return sock.sendMessage(sender, {
        text: "❌ This command works only in groups!",
      });
    }

    const metadata = await sock.groupMetadata(sender);

    // Find the person who issued the command
    const user = message.key.participant;
    const userData = metadata.participants.find((p) => p.id === user);

    // Admin check
    if (
      !userData ||
      (userData.admin !== "admin" && userData.admin !== "superadmin")
    ) {
      return sock.sendMessage(sender, {
        text: "❌ Only group admins can use this command!",
      });
    }

    // Get target from replied message
    const quoted =
      message.message?.extendedTextMessage?.contextInfo?.participant;

    if (!quoted) {
      return sock.sendMessage(sender, {
        text: "⚠️ Reply to the member's message with .kick",
      });
    }

    // Prevent removing admins
    const targetData = metadata.participants.find((p) => p.id === quoted);

    if (!targetData) {
      return sock.sendMessage(sender, {
        text: "❌ Member not found!",
      });
    }

    if (targetData.admin) {
      return sock.sendMessage(sender, {
        text: "❌ Admins cannot be removed using this command!",
      });
    }

    await sock.groupParticipantsUpdate(sender, [quoted], "remove");

    await sock.sendMessage(sender, {
      text: `✅ Member removed successfully.`,
    });
  },
};
