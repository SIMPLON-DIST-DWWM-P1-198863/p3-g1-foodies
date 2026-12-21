import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";
import { json } from "express";

config();
const { API_PORT, PG_HOST, PG_PORT, PG_USER, PG_PASSWORD, PG_DATABASE } =
  process.env;
const PORT = API_PORT;
const app = express();
app.use(cors());
app.use(json());

app.use(express.json());

const db = new Pool({
  //can find these data in the settings of Home PGSQL on SQLectron
  host: PG_HOST,
  port: Number(PG_PORT),
  user: PG_USER,
  password: PG_PASSWORD,
  database: PG_DATABASE,
});

//Get first table:
app.get("/blog", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id_news, created_at, content, author FROM blog",
  );
  res.json(rows);
});

//Add article:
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

// Get a specific article:
app.get("/blog/:id", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id_news, created_at, content, author FROM blog WHERE id_news=$1",
    [Number(req.params.id)],
  );
  res.json(rows[0]);
});

//Delete a specifc article:
app.delete("/blog/:id", async (req, res) => {
  const { rows } = await db.query("DELETE FROM blog WHERE id_news=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

// Modify an article (can use PATCH or PUT):
app.patch("/blog/:id", async (req, res) => {
  const { rows } = await db.query(
    "UPDATE blog SET author=$1, content=$2 WHERE id_news=$3 RETURNING *",
    [req.body.author, req.body.content, Number(req.params.id)],
  );

  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});