const express = require("express");

const app = express();

app.get("/status", (req, res) => {
  res.send("API Gateway is running 🚀");
});

app.get("/users", (req, res) => {
  res.json([
    { name: "Alice", email: "alice@test.com" },
    { name: "Bob", email: "bob@test.com" }
  ]);
});

app.listen(3000, () => {
  console.log("API Gateway is running 🚀");
});