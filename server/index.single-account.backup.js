import express from "express";
import cors from "cors";
import { Buffer } from "node:buffer";

import makeWASocket, {
  Browsers,
  DisconnectReason,
  useMultiFileAuthState,
  fetchLatestWaWebVersion,
} from "@whiskeysockets/baileys";

import QRCode from "qrcode";
import pino from "pino";

const app = express();
const PORT = 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "8mb" }));

let sock = null;
let connectionStatus = "disconnected";
let qrCodeData = null;
let connectionStarting = false;

// WhatsApp status and QR code
app.get("/api/whatsapp/status", async (req, res) => {
  try {
    let qrImage = null;

    if (qrCodeData) {
      qrImage = await QRCode.toDataURL(qrCodeData, {
        width: 280,
        margin: 2,
      });
    }

    res.json({
      status: connectionStatus,
      connected: connectionStatus === "connected",
      qr: qrImage,
    });
  } catch (error) {
    console.error("QR generation error:", error.message);

    res.status(500).json({
      error: "Could not generate QR code.",
    });
  }
});

// Connect WhatsApp using QR code
app.post("/api/whatsapp/connect", async (req, res) => {
  try {
    if (sock && connectionStatus === "connected") {
      return res.json({
        message: "WhatsApp is already connected.",
      });
    }

    if (connectionStarting || sock) {
      return res.status(409).json({
        error: "A WhatsApp connection is already active.",
      });
    }

    connectionStarting = true;
    qrCodeData = null;
    connectionStatus = "connecting";

    const { state, saveCreds } = await useMultiFileAuthState(
      "./server/fullpp_auth",
    );

    let waVersion;

    try {
      const latest = await fetchLatestWaWebVersion();
      waVersion = latest.version;

      console.log("Using WhatsApp Web version:", waVersion.join("."));
    } catch (error) {
      console.warn(
        "Could not fetch latest WhatsApp Web version:",
        error.message,
      );
    }

    const socket = makeWASocket({
      ...(waVersion ? { version: waVersion } : {}),
      auth: state,
      browser: Browsers.macOS("Chrome"),
      logger: pino({ level: "warn" }),
      markOnlineOnConnect: false,
      syncFullHistory: false,
    });

    sock = socket;
    connectionStarting = false;

    socket.ev.on("creds.update", saveCreds);

    socket.ev.on("connection.update", ({ connection, qr, lastDisconnect }) => {
      if (qr) {
        qrCodeData = qr;
        connectionStatus = "qr";

        console.log("FullPP QR code generated. Scan it with WhatsApp.");
      }

      if (connection === "connecting") {
        connectionStatus = "connecting";
      }

      if (connection === "open") {
        connectionStatus = "connected";
        qrCodeData = null;

        console.log("FullPP WhatsApp connected!");
      }

      if (connection === "close") {
        connectionStatus = "disconnected";
        qrCodeData = null;

        const error = lastDisconnect?.error;
        const code = error?.output?.statusCode;

        console.log("\n========== FULLPP DISCONNECT ==========");
        console.log("Disconnect code:", code ?? "Unknown");
        console.log("Disconnect message:", error?.message ?? "No message");
        console.log(
          "Disconnect details:",
          error?.output?.payload ?? "No details",
        );
        console.log("========================================\n");

        if (code === DisconnectReason.loggedOut) {
          console.log("FullPP WhatsApp session logged out.");
        }

        if (sock === socket) {
          sock = null;
        }
      }
    });

    if (state.creds.registered) {
      console.log("Saved FullPP session found. Connecting...");
    }

    res.json({
      success: true,
      message: "WhatsApp connection started. Waiting for QR code...",
    });
  } catch (error) {
    console.error("WhatsApp connection error:", error);

    connectionStarting = false;
    connectionStatus = "disconnected";
    qrCodeData = null;
    sock = null;

    res.status(500).json({
      error: error.message || "WhatsApp connection failed.",
    });
  }
});

// Update WhatsApp profile picture
app.post("/api/whatsapp/profile-picture", async (req, res) => {
  try {
    if (!sock || connectionStatus !== "connected" || !sock.user?.id) {
      return res.status(400).json({
        error: "Connect WhatsApp before updating your profile picture.",
      });
    }

    const { imageData } = req.body;

    if (typeof imageData !== "string") {
      return res.status(400).json({
        error: "No image was received.",
      });
    }

    const match = imageData.match(
      /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/,
    );

    if (!match) {
      return res.status(400).json({
        error: "Please send a valid PNG, JPG, or WEBP image.",
      });
    }

    const imageBuffer = Buffer.from(match[2], "base64");

    if (!imageBuffer.length || imageBuffer.length > 5 * 1024 * 1024) {
      return res.status(400).json({
        error: "Image must be smaller than 5 MB.",
      });
    }

    await sock.updateProfilePicture(sock.user.id, imageBuffer);

    console.log("WhatsApp profile picture updated!");

    res.json({
      success: true,
      message: "WhatsApp profile picture updated successfully!",
    });
  } catch (error) {
    console.error("Profile picture update error:", error);

    res.status(500).json({
      error: "Could not update the profile picture. Please try again.",
    });
  }
});

// Start backend
app.listen(PORT, "127.0.0.1", () => {
  console.log(`FullPP backend running at http://localhost:${PORT}`);
});
