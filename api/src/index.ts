import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";

config();
const { API_PORT, PG_HOST, PG_PORT, PG_USER, PG_PASSWORD, PG_DATABASE } =
  process.env;
const PORT = API_PORT;
const app = express();
app.use(cors());

const db = new Pool({
  host: PG_HOST,
  port: Number(PG_PORT),
  user: PG_USER,
  password: PG_PASSWORD,
  database: PG_DATABASE,
});

app.get("/", async (req, res) => {
  const { rows } = await db.query("SELECT 1+1;");
  res.json(rows);
});

app.get("/blog/:id", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id_news, created_at, content, author FROM blog WHERE id_news = $1",
    [req.params.id],
  );
  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
