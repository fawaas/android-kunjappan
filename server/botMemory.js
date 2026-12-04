import pool from "./db.js";

export async function getBotMemory(chatId) {
  const result = await pool.query(
    `SELECT messages
     FROM whatsapp_memory
     WHERE chat_id = $1`,
    [chatId],
  );

  return result.rows[0]?.messages ?? [];
}

export async function addBotMemory(chatId, role, text) {
  await pool.query(
    `INSERT INTO whatsapp_memory (chat_id, messages, updated_at)
     VALUES ($1, $2::jsonb, NOW())
     ON CONFLICT (chat_id)
     DO UPDATE SET
       messages = (
         SELECT COALESCE(jsonb_agg(item), '[]'::jsonb)
         FROM (
           SELECT item
           FROM jsonb_array_elements(
             whatsapp_memory.messages ||
             EXCLUDED.messages
           ) WITH ORDINALITY AS entries(item, position)
           ORDER BY position DESC
           LIMIT 30
         ) AS recent
       ),
       updated_at = NOW()`,
    [
      chatId,
      JSON.stringify([
        {
          role,
          text,
          time: new Date().toISOString(),
        },
      ]),
    ],
  );
}
