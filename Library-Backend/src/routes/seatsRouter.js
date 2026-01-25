const express = require("express");
const seatsRouter = express.Router();
const getAllSeatsDetails = require("../controllers/seatsRouter/getAllSeatsDetails");
const verifyManagerToken = require("../middlewares/verifyManagerToken");
const getAllBookingsBySeatNo = require("../controllers/seatsRouter/getAllBookingsBySeatNo");

seatsRouter.get("/list", verifyManagerToken, getAllSeatsDetails);
seatsRouter.get("/bookings/:seatNo", verifyManagerToken, getAllBookingsBySeatNo);

module.exports = seatsRouter;