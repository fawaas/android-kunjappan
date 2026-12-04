import express from "express";
import process from "node:process";
import crypto from "node:crypto";
import { Buffer } from "node:buffer";

import pool from "./db.js";

import {
  createVisitorToken,
  createVisitorSession,
  findVisitorSession,
  listAccounts,
  findVisitorAccount,
} from "./sessionManager.js";

import {
  startWhatsAppAccount,
  restartWhatsAppAccount,
  getAccountState,
  getWhatsAppSocket,
} from "./whatsappManager.js";

const router = express.Router();

const COOKIE_NAME = "fullpp_visitor";
const MAX_ACCOUNTS_PER_VISITOR = 5;

async function getVisitor(req) {
  const token = req.cookies?.[COOKIE_NAME];
  return findVisitorSession(token);
}

// CREATE OR REUSE VISITOR SESSION
router.post("/session", async (req, res) => {
  try {
    const existingToken = req.cookies?.[COOKIE_NAME];

    // Reuse existing visitor session
    if (existingToken) {
      const existingVisitorId = await findVisitorSession(existingToken);

      if (existingVisitorId) {
        return res.json({
          success: true,
          visitorId: existingVisitorId,
          reused: true,
        });
      }
    }

    // Create a new visitor only if no valid session exists
    const token = createVisitorToken();
    const visitorId = await createVisitorSession(token);

    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
      maxAge: 30 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    res.status(201).json({
      success: true,
      visitorId,
      reused: false,
    });
  } catch (error) {
    console.error("Visitor session error:", error);

    res.status(500).json({
      error: "Could not create visitor session.",
    });
  }
});

// LIST VISITOR ACCOUNTS
router.get("/accounts", async (req, res) => {
  try {
    const visitorId = await getVisitor(req);

    if (!visitorId) {
      return res.status(401).json({
        error: "Visitor session required.",
      });
    }

    const accounts = await listAccounts(visitorId);

    res.json({ accounts });
  } catch (error) {
    console.error("Account list error:", error);

    res.status(500).json({
      error: "Could not load accounts.",
    });
  }
});

// ADD VISITOR ACCOUNT
router.post("/accounts", async (req, res) => {
  try {
    const visitorId = await getVisitor(req);

    if (!visitorId) {
      return res.status(401).json({
        error: "Visitor session required.",
      });
    }

    const accountName =
      typeof req.body?.accountName === "string"
        ? req.body.accountName.trim()
        : "";

    if (!accountName || accountName.length > 40) {
      return res.status(400).json({
        error: "Account name must be between 1 and 40 characters.",
      });
    }

    const countResult = await pool.query(
      `SELECT COUNT(*)::int AS total
       FROM whatsapp_accounts
       WHERE visitor_id = $1`,
      [visitorId],
    );

    if (countResult.rows[0].total >= MAX_ACCOUNTS_PER_VISITOR) {
      return res.status(403).json({
        error: "Maximum of 5 WhatsApp accounts allowed.",
      });
    }

    const result = await pool.query(
      `INSERT INTO whatsapp_accounts
       (id, visitor_id, account_name, status)
       VALUES ($1, $2, $3, 'disconnected')
       RETURNING id, account_name, status, created_at`,
      [crypto.randomUUID(), visitorId, accountName],
    );

    res.status(201).json({
      success: true,
      account: result.rows[0],
    });
  } catch (error) {
    console.error("Add account error:", error);

    res.status(500).json({
      error: "Could not add account.",
    });
  }
});

// CONNECT WHATSAPP ACCOUNT
router.post("/accounts/:accountId/connect", async (req, res) => {
  try {
    const visitorId = await getVisitor(req);

    if (!visitorId) {
      return res.status(401).json({
        error: "Visitor session required.",
      });
    }

    const account = await findVisitorAccount(req.params.accountId, visitorId);

    if (!account) {
      return res.status(404).json({
        error: "Account not found.",
      });
    }

    const result = await startWhatsAppAccount(account.id);

    res.json(result);
  } catch (error) {
    console.error("WhatsApp connect error:", error);

    res.status(500).json({
      error: "Could not start WhatsApp connection.",
    });
  }
});

// RESTART WHATSAPP ACCOUNT
router.post("/accounts/:accountId/restart", async (req, res) => {
  try {
    const visitorId = await getVisitor(req);

    if (!visitorId) {
      return res.status(401).json({
        error: "Visitor session required.",
      });
    }

    const account = await findVisitorAccount(req.params.accountId, visitorId);

    if (!account) {
      return res.status(404).json({
        error: "Account not found.",
      });
    }

    const result = await restartWhatsAppAccount(account.id);

    res.json(result);
  } catch (error) {
    console.error("QR restart error:", error);

    res.status(500).json({
      error: "Could not restart WhatsApp connection.",
    });
  }
});

// GET WHATSAPP QR AND STATUS
router.get("/accounts/:accountId/status", async (req, res) => {
  try {
    const visitorId = await getVisitor(req);

    if (!visitorId) {
      return res.status(401).json({
        error: "Visitor session required.",
      });
    }

    const account = await findVisitorAccount(req.params.accountId, visitorId);

    if (!account) {
      return res.status(404).json({
        error: "Account not found.",
      });
    }

    const state = getAccountState(account.id);

    res.json({
      status: state.status,
      connected: state.status === "connected",
      qr: state.qr,
    });
  } catch (error) {
    console.error("WhatsApp status error:", error);

    res.status(500).json({
      error: "Could not get account status.",
    });
  }
});

// UPDATE WHATSAPP PROFILE PICTURE
router.post("/accounts/:accountId/profile-picture", async (req, res) => {
  try {
    const visitorId = await getVisitor(req);

    if (!visitorId) {
      return res.status(401).json({
        error: "Visitor session required.",
      });
    }

    const account = await findVisitorAccount(req.params.accountId, visitorId);

    if (!account) {
      return res.status(404).json({
        error: "Account not found.",
      });
    }

    const socket = getWhatsAppSocket(account.id);

    if (!socket || !socket.user?.id) {
      return res.status(400).json({
        error: "Connect this WhatsApp account first.",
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

    await socket.updateProfilePicture(socket.user.id, imageBuffer);

    res.json({
      success: true,
      message: "WhatsApp profile picture updated successfully!",
    });
  } catch (error) {
    console.error("Profile picture update error:", error);

    res.status(500).json({
      error: "Could not update the profile picture.",
    });
  }
});

export default router;
