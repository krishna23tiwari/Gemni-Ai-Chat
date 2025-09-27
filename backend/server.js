const express = require("express");
const cors = require("cors");
const uploadRoutes = require("./Routes/uploadsRoutes");
const chatRoutes = require("./Routes/chatRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", uploadRoutes);
app.use("/api", chatRoutes);

// Error middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
