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

app.use(express.json());

const db = new Pool({
  host: PG_HOST,
  port: Number(PG_PORT),
  user: PG_USER,
  password: PG_PASSWORD,
  database: PG_DATABASE,
});

app.get("/blog", async (req, res) => {
  const { rows } = await db.query(
    "SELECT * FROM blog ORDER BY created_at DESC;",
  );
  res.json(rows);
});

app.post("/blog", async (req, res) => {
  const { content, author } = req.body;

  if (!content || !author) {
    res.status(400).json({ error: "content et author sont obligatoires" });
    return;
  }

  try {
    const { rows } = await db.query(
      `INSERT INTO blog (content, author, created_at)
        VALUES ($1, $2, NOW())
       RETURNING *;`,
      [content, author],
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});
app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
