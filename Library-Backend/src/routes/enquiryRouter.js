const express = require("express");
const enquiryRouter = express.Router();
const enquiryController = require("../controllers/enquiryController");
const createNewEnquiry = require("../controllers/enquiryRouter/createNewEnquiry"); // Your existing student-side controller
const verifyManagerToken = require("../middlewares/verifyManagerToken");

// Student Side
enquiryRouter.post("/add", createNewEnquiry);

// Admin Side
enquiryRouter.get("/list", verifyManagerToken, enquiryController.getAllEnquiries);
enquiryRouter.delete("/:id", verifyManagerToken, enquiryController.deleteEnquiry);

module.exports = enquiryRouter;