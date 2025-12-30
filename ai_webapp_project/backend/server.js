const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
const PORT = process.env.PORT || 3000;

// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Simple JSON database
app.get("/api/data", (req, res) => {
  const db = JSON.parse(fs.readFileSync(path.join(__dirname, "db.json")));
  res.json(db);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
