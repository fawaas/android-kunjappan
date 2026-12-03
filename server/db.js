import pg from "pg";
import process from "node:process";

const { Pool } = pg;

const pool = new Pool({
  host: "localhost",
  port: 5432,
  database: "fullpp_db",
  user: process.env.USER,
});

pool.on("error", (error) => {
  console.error("Unexpected database error:", error);
});

export default pool;
