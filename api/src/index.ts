import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";
import { json } from "express";

config();
const PORT = process.env.API_PORT;
const app = express();
app.use(cors());
app.use(json());

const db = new Pool({
  //can find these data in the settings of Home PGSQL on SQLectron
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

//Initialization:
app.get("/", (req, res) => {
  res.json({ msg: "Hello dear visitor, please go to /blog" });
});

//Get first table:
app.get("/blog", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id_news, created_at, content, author FROM blog LIMIT 10",
  );
  res.json(rows);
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
  const { rows } = await db.query(
    "DELETE FROM blog WHERE id_news=$1 RETURNING *",
    [Number(req.params.id)],
  );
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
