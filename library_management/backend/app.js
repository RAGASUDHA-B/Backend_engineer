const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const bookRoutes = require("./routes/bookRoutes");
const issueRoutes = require("./routes/issueRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Library Management API is running");
});

app.use("/api/students", studentRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/issues", issueRoutes);

module.exports = app;