
const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "ZUUDE API"
  });
});

let orders = [];

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.post("/api/orders", (req, res) => {
  const { name, phone, address } = req.body;

  if (!name || !phone || !address) {
    return res.status(400).json({
      error: "Name, phone and address are required"
    });
  }

  const order = {
    id: Date.now(),
    name,
    phone,
    address,
    status: "new"
  };

  orders.push(order);

  res.status(201).json({
    message: "Order created successfully",
    order
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ZUUDE API running on port ${PORT}`);
});
