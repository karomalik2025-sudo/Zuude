const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const db = new Database("zuude.db");

app.use(express.json());

db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    status TEXT DEFAULT 'new'
  )
`);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "ZUUDE API" });
});

app.get("/api/orders", (req, res) => {
  const orders = db.prepare("SELECT * FROM orders ORDER BY id DESC").all();
  res.json(orders);
});

app.post("/api/orders", (req, res) => {
  const { name, phone, address } = req.body;

  if (!name || !phone || !address) {
    return res.status(400).json({
      error: "Name, phone and address are required"
    });
  }

  const result = db.prepare(
    "INSERT INTO orders (name, phone, address) VALUES (?, ?, ?)"
  ).run(name, phone, address);

  res.status(201).json({
    message: "Order created successfully",
    id: result.lastInsertRowid
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ZUUDE API running on port ${PORT}`);
});
