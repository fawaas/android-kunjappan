import makeWASocket, {
  Browsers,
  DisconnectReason,
  fetchLatestWaWebVersion,
} from "@whiskeysockets/baileys";

import { createPostgresAuthState } from "./postgresAuthState.js";
import QRCode from "qrcode";
import pino from "pino";
import pool from "./db.js";

import { saveSocket, getSocket, removeSocket } from "./sessionManager.js";

import { attachBotHandler } from "./botBridge.js";

const connectionStates = new Map();
const connectionRuns = new Map();
const restartAttempts = new Map();

const welcomeMessages = [
  "ഹലോ! 👋",
  "Njan Android Kunjappan aanu! 🤖",
  "Your WhatsApp has been successfully connected! ✅",
  "Type .menu to explore all my commands. 🚀",
  "Enjoy using Android Kunjappan! ❤️",
];

async function sendWelcomeMessage(accountId, socket) {
  try {
    const userJid = socket.user?.lid || socket.user?.id;

    if (!userJid) {
      throw new Error("Connected WhatsApp user ID not available");
    }

    const targetJid = userJid.replace(/:\d+@/, "@");

    console.log(`Sending welcome messages to account ${accountId}`);

    for (let i = 0; i < welcomeMessages.length; i++) {
      await socket.sendMessage(targetJid, {
        text: welcomeMessages[i],
      });

      console.log(
        `Welcome message ${i + 1}/${welcomeMessages.length} sent to ${accountId}`,
      );

      if (i < welcomeMessages.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }

    console.log(`All welcome messages sent to account ${accountId}`);
  } catch (error) {
    console.error(`Welcome message failed for ${accountId}:`, error);
  }
}

export function getAccountState(accountId) {
  return (
    connectionStates.get(accountId) ?? {
      status: "disconnected",
      qr: null,
    }
  );
}

async function updateAccountStatus(accountId, status) {
  await pool.query(
    `UPDATE whatsapp_accounts
     SET status = $1
     WHERE id = $2`,
    [status, accountId],
  );
}

export async function startWhatsAppAccount(accountId) {
  if (getSocket(accountId)) {
    return {
      success: true,
      message: "Account already has an active socket.",
    };
  }

  if (getAccountState(accountId).status === "connecting") {
    return {
      success: true,
      message: "Connection is already starting.",
    };
  }

  const runId = Symbol(accountId);
  connectionRuns.set(accountId, runId);

  connectionStates.set(accountId, {
    status: "connecting",
    qr: null,
  });

  await updateAccountStatus(accountId, "connecting");

  try {
    const { state, saveCreds } = await createPostgresAuthState(accountId);

    let waVersion;

    try {
      const latest = await fetchLatestWaWebVersion();
      waVersion = latest.version;

      console.log("WhatsApp Web version:", waVersion.join("."));
    } catch (error) {
      console.warn("Version fetch failed:", error.message);
    }

    if (connectionRuns.get(accountId) !== runId) {
      return {
        success: false,
        message: "Connection cancelled.",
      };
    }

    const socket = makeWASocket({
      ...(waVersion ? { version: waVersion } : {}),
      auth: state,
      browser: Browsers.macOS("Chrome"),
      logger: pino({ level: "warn" }),
      markOnlineOnConnect: false,
      syncFullHistory: false,
    });

    saveSocket(accountId, socket);

    socket.ev.on("creds.update", saveCreds);

    attachBotHandler(socket, accountId).catch((error) => {
      console.error(`Kunjappan bot attachment failed for ${accountId}:`, error);
    });

    socket.ev.on(
      "connection.update",
      async ({ connection, qr, lastDisconnect }) => {
        if (connectionRuns.get(accountId) !== runId) {
          return;
        }

        try {
          if (qr) {
            const qrImage = await QRCode.toDataURL(qr, {
              width: 280,
              margin: 2,
            });

            if (connectionRuns.get(accountId) !== runId) {
              return;
            }

            connectionStates.set(accountId, {
              status: "qr",
              qr: qrImage,
            });

            await updateAccountStatus(accountId, "qr");

            console.log(`QR generated for account ${accountId}`);
          }

          if (connection === "connecting") {
            connectionStates.set(accountId, {
              status: "connecting",
              qr: null,
            });

            await updateAccountStatus(accountId, "connecting");
          }

          if (connection === "open") {
            console.log("🎉 CONNECTION OPEN EVENT:", accountId);

            connectionStates.set(accountId, {
              status: "connected",
              qr: null,
            });

            restartAttempts.delete(accountId);

            await updateAccountStatus(accountId, "connected");

            console.log(`WhatsApp account ${accountId} connected!`);

            await sendWelcomeMessage(accountId, socket);
          }

          if (connection === "close") {
            const error = lastDisconnect?.error;
            const code = error?.output?.statusCode;

            console.log(
              `Account ${accountId} disconnected. Code:`,
              code ?? "Unknown",
            );

            if (getSocket(accountId) === socket) {
              removeSocket(accountId);
            }

            connectionStates.set(accountId, {
              status: "disconnected",
              qr: null,
            });

            await updateAccountStatus(accountId, "disconnected");

            // 515: Baileys requires a fresh socket
            if (code === DisconnectReason.restartRequired) {
              const attempts = restartAttempts.get(accountId) ?? 0;

              if (attempts < 2) {
                restartAttempts.set(accountId, attempts + 1);

                console.log(`Restarting account ${accountId} after 515...`);

                setTimeout(() => {
                  if (connectionRuns.get(accountId) !== runId) {
                    return;
                  }

                  connectionRuns.delete(accountId);

                  startWhatsAppAccount(accountId).catch((restartError) => {
                    console.error("Automatic restart failed:", restartError);
                  });
                }, 1000);
              } else {
                console.error(`Account ${accountId}: restart limit reached.`);
              }

              return;
            }

            // 401: Credentials were rejected/logged out
            if (code === DisconnectReason.loggedOut) {
              restartAttempts.delete(accountId);

              console.error(
                `Account ${accountId} logged out. Fresh pairing required.`,
              );

              return;
            }

            console.warn(
              `Account ${accountId} closed. No automatic retry for code ${code}.`,
            );
          }
        } catch (error) {
          console.error(`Connection update error for ${accountId}:`, error);
        }
      },
    );

    return {
      success: true,
      message: "WhatsApp connection started.",
    };
  } catch (error) {
    if (connectionRuns.get(accountId) === runId) {
      connectionStates.set(accountId, {
        status: "disconnected",
        qr: null,
      });

      removeSocket(accountId);

      await updateAccountStatus(accountId, "disconnected");
    }

    console.error(`Account ${accountId} error:`, error);

    throw error;
  }
}

// Manually restart one account
export async function restartWhatsAppAccount(accountId) {
  const socket = getSocket(accountId);

  connectionRuns.delete(accountId);
  restartAttempts.delete(accountId);

  if (socket) {
    try {
      socket.end(new Error("Manual account restart"));
    } catch (error) {
      console.warn("Socket close warning:", error.message);
    }
  }

  removeSocket(accountId);

  connectionStates.set(accountId, {
    status: "disconnected",
    qr: null,
  });

  await updateAccountStatus(accountId, "disconnected");

  await new Promise((resolve) => setTimeout(resolve, 1000));

  return startWhatsAppAccount(accountId);
}

export function getWhatsAppSocket(accountId) {
  return getSocket(accountId);
}
