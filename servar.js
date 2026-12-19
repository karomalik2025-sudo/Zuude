const express = require("express");

const app = express();
app.use(express.json());
app.use(express.static('public'));
app.get("/", (req, res) => {
  res.json({
    name: "ZUUDE",
    message: "Welcome to ZUUDE",
    city: "Erbil",
    status: "API is running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "ZUUDE API"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ZUUDE API running on port ${PORT}`);
});
