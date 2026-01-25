const express = require("express");
const dashboardRouter = express.Router();
const verifyManagerToken = require("../middlewares/verifyManagerToken");
const getDashboardStats = require("../controllers/dashboardRouter/getDashboardStats");

dashboardRouter.get("/stats", verifyManagerToken, getDashboardStats);

module.exports = dashboardRouter;