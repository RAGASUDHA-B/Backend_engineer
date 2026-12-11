const express = require("express");
const cors = require("cors");

const billRoutes = require("./routes/billRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Electricity Bill API is running");
});

app.use("/api/bills", billRoutes);

module.exports = app;