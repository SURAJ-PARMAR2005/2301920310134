const express = require("express");
const Router = express.Router();

const logController = require("../controllers/log.controllers");

Router.post("/logs", logController.logRoutes);

module.exports = Router;