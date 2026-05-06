const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors()); // ✅ THIS FIXES YOUR ERROR
app.use(express.json());

mongoose.connect("mongodb+srv://admin:admin123@todo.fp2tiow.mongodb.net/?appName=todo")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const todoRoutes = require("./routes/todoRoutes");
app.use("/api/todos", todoRoutes);

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});