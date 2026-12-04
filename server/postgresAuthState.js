import { BufferJSON, initAuthCreds, proto } from "@whiskeysockets/baileys";
import pool from "./db.js";

// Serialize values while preserving Buffers and other Baileys data.
function serialize(value) {
  return JSON.stringify(value, BufferJSON.replacer);
}

// Restore values using Baileys' BufferJSON format.
function deserialize(value) {
  return JSON.parse(JSON.stringify(value), BufferJSON.reviver);
}

// Match Baileys' multi-file authentication filename conversion.
function formatKey(type, id) {
  return `${type}-${id}`.replace(/\//g, "__").replace(/:/g, "-");
}

async function saveValue(accountId, key, value) {
  await pool.query(
    `INSERT INTO whatsapp_auth (account_id, key, value, updated_at)
     VALUES ($1, $2, $3::jsonb, NOW())
     ON CONFLICT (account_id, key)
     DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
    [accountId, key, serialize(value)],
  );
}

export async function createPostgresAuthState(accountId) {
  const result = await pool.query(
    `SELECT value FROM whatsapp_auth
     WHERE account_id = $1 AND key = 'creds'`,
    [accountId],
  );

  const creds = result.rows[0]
    ? deserialize(result.rows[0].value)
    : initAuthCreds();

  if (!result.rows[0]) {
    await saveValue(accountId, "creds", creds);
  }

  const keys = {
    async get(type, ids) {
      if (!ids.length) return {};

      const names = ids.map((id) => formatKey(type, id));

      const result = await pool.query(
        `SELECT key, value FROM whatsapp_auth
         WHERE account_id = $1 AND key = ANY($2::text[])`,
        [accountId, names],
      );

      const stored = new Map(result.rows.map((row) => [row.key, row.value]));

      const output = {};

      for (const id of ids) {
        const value = stored.get(formatKey(type, id));

        let decoded = value === undefined ? null : deserialize(value);

        if (type === "app-state-sync-key" && decoded) {
          decoded = proto.Message.AppStateSyncKeyData.fromObject(decoded);
        }

        output[id] = decoded;
      }

      return output;
    },

    async set(data) {
      for (const [type, entries] of Object.entries(data)) {
        for (const [id, value] of Object.entries(entries)) {
          const key = formatKey(type, id);

          if (value === null || value === undefined) {
            await pool.query(
              `DELETE FROM whatsapp_auth
               WHERE account_id = $1 AND key = $2`,
              [accountId, key],
            );
          } else {
            await saveValue(accountId, key, value);
          }
        }
      }
    },
  };

  return {
    state: {
      creds,
      keys,
    },

    saveCreds: async () => {
      await saveValue(accountId, "creds", creds);
    },
  };
}
