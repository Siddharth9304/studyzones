const express = require("express");
const markAttendance = require("../controllers/attendanceRouter/markAttendance");
const fetchAttendance = require("../controllers/attendanceRouter/fetchAttendance");
const attendanceRouter = express.Router();
const verifyStudentToken = require("../middlewares/verifyStudentToken");
const  verifyManagerToken = require("../middlewares/verifyManagerToken");
const fetchAttendanceForAllUsers = require("../controllers/attendanceRouter/fetchAttendanceForAllUsers");
const markAttendance2 = require("../controllers/attendanceRouter/markAttendance2");

// to mark attendance
attendanceRouter.post("/mark", verifyManagerToken, markAttendance);

//to mark attendance (students path)
attendanceRouter.post("/mark2", verifyStudentToken, markAttendance2);

// fetch attendance records
attendanceRouter.get("/fetch", verifyStudentToken, fetchAttendance);

// fetch attendance records for a specific user (admin only)
attendanceRouter.get("/fetch-user/:userId", verifyManagerToken, fetchAttendance);

// fetch attendance records for all users (admin only)
attendanceRouter.get("/fetch-all", verifyManagerToken, fetchAttendanceForAllUsers);

module.exports = attendanceRouter;