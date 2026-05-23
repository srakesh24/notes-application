const express = require("express");
const cors = require("cors");

const noteRoutes = require("./routes/noteRoutes");
const logger = require("./middleware/logger");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();


// Middleware
app.use(cors());

app.use(express.json());

app.use(logger);


// Routes
app.use("/notes", noteRoutes);
app.use("/api/auth", authRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Backend Running");
});


// Server
app.listen(5000, () => {
    console.log("Server started on port 5000");
});