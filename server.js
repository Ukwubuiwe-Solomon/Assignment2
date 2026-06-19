require("dotenv").config();
const express = require("express");
const { error } = require("node:console");
const path = require("node:path");
const app = express();
const PORT = process.env.PORT;

app.use(express.json());

//Server static HTML page from the public directory
app.use(express.static(path.join(__dirname, "public")));

// custom Middleware
app.use((req, res, next) => {
  console.log(`${new Date()} - ${req.method} ${req.url}`);
  next();
});

// Routes

app.post("/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(404).json({
      error: "Bad Request",
      message: "Missing required fields: 'name' and 'email' are both required.",
    });
  }

  res.send(`Hello, ${name}!`);
});

app.get("/user/:id", (req, res) => {
  const userId = req.params.id;
  res.send(`User ${userId} profile`);
});

app.listen(PORT, () => {
  console.log(`Example My Week 2 Assignment App listening on port ${PORT}`);
});
