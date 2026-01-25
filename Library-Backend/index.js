if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}
const express = require("express");
const app = express();
const redisClient = require("./src/config/redis");
const main = require("./src/config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { authRouter, userRouter, bookingRouter, seatsRouter } = require("./src/routes");
const attendanceRouter = require("./src/routes/attendanceRouter");
const dashboardRouter = require("./src/routes/dashboardRouter");
const enquiryRouter = require("./src/routes/enquiryRouter");
const libraryRouter = require("./src/routes/libraryRouter");

// resolving cors issues for frontend origin
app.use(cors({
    origin: [process.env.FRONTEND_ORIGIN, "https://parikshalibrary.in", "https://www.parikshalibrary.in", process.env.WAKE_UP_ORIGIN, process.env.MANAGER_PANEL_ORIGIN],
    credentials: true
}))
app.use(express.json());
app.use(cookieParser());

// Routes
// for auth related routes - login, logout, check authentication
app.use("/auth", authRouter);

// to add new user
app.use("/users", userRouter)

// for seats related routes
app.use("/seats", seatsRouter);

// // for users related routes
// app.use("/userslist", usersRouter);

// for bookings related routes
app.use("/bookings", bookingRouter);

// for attendance related routes
app.use("/attendance", attendanceRouter);

// for dashboard related routes
app.use("/dashboard", dashboardRouter);

// for enquiries related routes
app.use("/enquiry", enquiryRouter);

// for libraries related routes
app.use("/libraries", libraryRouter);

// wake up route for uptime robot
app.get("/health", (req, res) => {
  return res.send("All good here!");
});

PORT_NO = process.env.PORT_NO || 8080;

// starting backend server
app.listen(PORT_NO, async () => {
    try{
    // connecting with database and redis
    await Promise.all([main(), redisClient.connect()]);
    console.log("Pariksha Library Backend Server started at port", process.env.PORT_NO);
    } catch (error) {
        console.log(error.message);
    }
})
