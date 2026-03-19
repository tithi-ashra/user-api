const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Middleware (Logging)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Middleware (Simple Auth)
app.use((req, res, next) => {
  if (req.headers.authorization === "secret") {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
});

// In-memory data
let users = [];
let id = 1;

// GET all users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST create user
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  const newUser = { id: id++, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT update user
app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Invalid data" });
  }

  user.name = name;
  user.email = email;

  res.json(user);
});

// DELETE user
app.delete("/users/:id", (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.json({ message: "User deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
