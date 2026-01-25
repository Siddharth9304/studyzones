const express = require("express");
const libraryRouter = express.Router();
const addLibrary = require("../controllers/libraryRouter/addLibrary");
const verifyAdminToken = require("../middlewares/verifyAdminToken");

// to add new library
libraryRouter.post("/add-new", verifyAdminToken, addLibrary);

module.exports = libraryRouter;
