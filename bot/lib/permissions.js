import { config } from "../config.js";

export function isOwner(sender) {
  const number = sender?.split("@")[0]?.split(":")[0];

  return number === config.ownerNumber;
}

export async function isGroupAdmin(sock, groupId, sender) {
  try {
    const metadata = await sock.groupMetadata(groupId);

    const number = sender?.split("@")[0]?.split(":")[0];

    const participant = metadata.participants.find((p) => {
      const participantNumber = p.id?.split("@")[0]?.split(":")[0];
      return participantNumber === number;
    });

    return (
      participant?.admin === "admin" || participant?.admin === "superadmin"
    );
  } catch (error) {
    console.error("Admin check failed:", error.message);
    return false;
  }
}

export async function isBotAdmin(sock, groupId) {
  try {
    const metadata = await sock.groupMetadata(groupId);

    const botId = sock.user?.id?.split(":")[0];

    const participant = metadata.participants.find((p) => {
      return p.id?.split("@")[0]?.split(":")[0] === botId;
    });

    return (
      participant?.admin === "admin" || participant?.admin === "superadmin"
    );
  } catch {
    return false;
  }
}
