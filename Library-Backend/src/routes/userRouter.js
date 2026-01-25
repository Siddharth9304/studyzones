const express = require("express");
const verifyManagerToken = require("../middlewares/verifyManagerToken");
const verifyStudentToken = require("../middlewares/verifyStudentToken");
const addNewUser = require("../controllers/usersRouter/addNewUser");
const getUsers = require("../controllers/usersRouter/getUsers");
const sendOtpForRegistration = require("../controllers/usersRouter/sendOtpForRegisteration");
const verifyOtpAndRegisterUser = require("../controllers/usersRouter/verifyOtpAndRegisterUser");
const sendOtpForLoginUser = require("../controllers/usersRouter/sendOtpForLoginUser");
const verifyOtpAndLoginUser = require("../controllers/usersRouter/verifyOtpAndLoginUser");
const verifyRegisterationOtp = require("../middlewares/verifyRegisterationOtp");
const verifyLoginOtp = require("../middlewares/verifyLoginOtp");
const authenticateUserOnMount = require("../controllers/usersRouter/authenticateUserOnMount");
const logoutUser = require("../controllers/usersRouter/logoutUser");
const editUserProfile = require("../controllers/usersRouter/editUserProfile");
const uploadProfilePicture = require("../controllers/usersRouter/uploadProfilePicture");
// const getUserBookings = require("../controllers/usersRouter/getUserBookings");
const getAllUsers = require("../controllers/usersRouter/getAllUsers");
const getUser = require("../controllers/usersRouter/getUser");
const getUserBookingsWithPagination = require("../controllers/usersRouter/getUserBookingsWithPagination");
const loginUser = require("../controllers/usersRouter/loginUser");
const upload = require("../config/multer");
const deleteUserAndRelatedData = require("../controllers/usersRouter/deleteUserAndRelatedData");
const userRouter = express.Router();


// to add new user
userRouter.post("/add", verifyManagerToken, addNewUser);

// to send otp for registration
userRouter.post("/register/send-otp", sendOtpForRegistration);

// to verify otp and register user
userRouter.post("/register/verify-otp", verifyRegisterationOtp, verifyOtpAndRegisterUser);

// to send otp for login user
userRouter.post("/login/send-otp", sendOtpForLoginUser);

// to verify otp and login user
userRouter.post("/login/verify-otp", verifyLoginOtp, verifyOtpAndLoginUser);   

// to login user using password
userRouter.post("/login", loginUser); 

// to authenticate user on app mount
userRouter.get("/authenticate", verifyStudentToken, authenticateUserOnMount);  

// user logout
userRouter.post("/logout", verifyStudentToken, logoutUser);

// edit user profile - general info
userRouter.put("/:userId/profile/edit", verifyStudentToken, editUserProfile);

// Use 'profileImage' as the key, consistent with frontend
userRouter.put("/profile-image/:userId", verifyStudentToken, upload.single("profileImage"), uploadProfilePicture);

// to get user past bookings - can be used in user profile page - check it later
userRouter.get("/:userId/bookings/list", verifyManagerToken, getUserBookingsWithPagination);

// to get all users with pagination
userRouter.get("/list", verifyManagerToken, getUsers);

// to get all user's username, contactNo and userId
userRouter.get("/all", verifyManagerToken, getAllUsers);

// to get user by id
userRouter.get("/:userId", verifyManagerToken, getUser);

// to delete a user and related data
userRouter.delete("/:userId", verifyManagerToken, deleteUserAndRelatedData);

module.exports = userRouter;