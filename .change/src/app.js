const express = require("express");
const logRoutes = require("../src/routes/log.routes");

const app = express();
app.use(express.json());

app.use("/api/",logRoutes);

module.exports = app;