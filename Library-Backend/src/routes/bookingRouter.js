const express = require("express");
const bookingRouter = express.Router();
const createNewBooking = require("../controllers/bookingsRouter/createNewBooking");
// const createNewBookingAuto = require("../controllers/bookingsRouter/createNewBookingAuto");
const verifyStudentToken = require("../middlewares/verifyStudentToken");
const verifyManagerToken = require("../middlewares/verifyManagerToken");
const makePayment = require("../controllers/bookingsRouter/makePayment");
const deletePayment = require("../controllers/bookingsRouter/deletePayment");
const deleteActiveBooking = require("../controllers/bookingsRouter/deleteActiveBooking");
const uploadPaymentScreenshot = require("../controllers/bookingsRouter/uploadPaymentScreenshot");
const getBookingsWithPagination = require("../controllers/bookingsRouter/getBookingsWithPagination");
const editBooking = require("../controllers/bookingsRouter/editBooking");
const fetchPaymentsByDate = require("../controllers/bookingsRouter/fetchPaymentsByDate");
const upload = require("../config/multer");

// to get bookings with pagination recent first order
bookingRouter.get("/list", verifyManagerToken, getBookingsWithPagination);

// to create new booking
bookingRouter.post("/add", verifyManagerToken, createNewBooking);

// to create new booking auto - allot seat automatically using ai suggestion
// bookingRouter.post("/add-auto", verifyToken, createNewBookingAuto);

// to delete active booking
bookingRouter.delete("/:bookingId", verifyManagerToken, deleteActiveBooking);

// to set status paid of booking
bookingRouter.patch("/:bookingId/pay", verifyManagerToken, makePayment); 

// to set status unpaid of booking
bookingRouter.delete("/:bookingId/pay", verifyManagerToken, deletePayment); 

// to edit booking details
bookingRouter.put("/:bookingId", verifyManagerToken, editBooking); 

// to fetch payments by date
bookingRouter.get("/payments", verifyManagerToken, fetchPaymentsByDate);

// Use 'paymentSreenshot' as the key, consistent with frontend
bookingRouter.post("/:bookingId/payment-screenshot/upload", verifyStudentToken, upload.single("paymentScreenshot"), uploadPaymentScreenshot);

module.exports = bookingRouter;