import crypto from "node:crypto";
import pool from "./db.js";

const sessions = new Map();

export function createVisitorToken() {
  return crypto.randomBytes(32).toString("hex");
}

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function createVisitorSession(token) {
  const id = crypto.randomUUID();
  const tokenHash = hashToken(token);

  await pool.query(
    `INSERT INTO visitor_sessions (id, token_hash, expires_at)
     VALUES ($1, $2, NOW() + INTERVAL '30 days')`,
    [id, tokenHash],
  );

  return id;
}

export async function findVisitorSession(token) {
  if (!token) return null;

  const result = await pool.query(
    `SELECT id
     FROM visitor_sessions
     WHERE token_hash = $1 AND expires_at > NOW()`,
    [hashToken(token)],
  );

  return result.rows[0]?.id ?? null;
}

export async function listAccounts(visitorId) {
  const result = await pool.query(
    `SELECT id, account_name, status, created_at
     FROM whatsapp_accounts
     WHERE visitor_id = $1
     ORDER BY created_at ASC`,
    [visitorId],
  );

  return result.rows;
}

// Verify that an account belongs to the visitor
export async function findVisitorAccount(accountId, visitorId) {
  const result = await pool.query(
    `SELECT id, visitor_id, account_name, status
     FROM whatsapp_accounts
     WHERE id = $1 AND visitor_id = $2`,
    [accountId, visitorId],
  );

  return result.rows[0] ?? null;
}

// Store independent WhatsApp sockets
export function saveSocket(accountId, socket) {
  sessions.set(accountId, socket);
}

export function getSocket(accountId) {
  return sessions.get(accountId) ?? null;
}

export function removeSocket(accountId) {
  sessions.delete(accountId);
}
