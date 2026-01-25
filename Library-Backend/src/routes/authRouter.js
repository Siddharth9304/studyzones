const express = require("express");
// const createNewAdmin = require("../controllers/authRouter/createNewAdmin");
const loginAdmin = require("../controllers/authRouter/loginAdmin");
const verifyAdminToken = require("../middlewares/verifyAdminToken");
const logoutAdmin = require("../controllers/authRouter/logoutAdmin");
const sendAdminBasicDetails = require("../controllers/authRouter/sendAdminBasicDetails");
const sendRegisterationLink = require("../controllers/authRouter/sendRegistrationLink");
const verifyEmailAndRegisterAdmin = require("../controllers/authRouter/verifyEmailAndRegisterAdmin");
const loginAdminToManagerPanel = require("../controllers/authRouter/loginAdminToManagerPanel");
const loginManager = require("../controllers/authRouter/loginManager");
const verifyManagerToken = require("../middlewares/verifyManagerToken");
const sendManagerBasicDetails = require("../controllers/authRouter/sendManagerBasicDetails");
// const logoutManager = require("../controllers/authRouter/logoutManager");
const authRouter = express.Router();


// For Admins

// to send verification Link for registeration
authRouter.post("/admin/send-registration-link", sendRegisterationLink);

authRouter.post("/admin/verify-registration-link", verifyEmailAndRegisterAdmin);

// authenticating admin
authRouter.get("/admin/check", verifyAdminToken, sendAdminBasicDetails);

// admin login
authRouter.post("/admin/login", loginAdmin);

// admin login to manager panel
authRouter.get("/admin/login-to-manager-panel/:libraryId", verifyAdminToken, loginAdminToManagerPanel);

// admin logout
authRouter.post("admin/logout", verifyAdminToken, logoutAdmin);

// manager login
authRouter.post("/manager/login", loginManager);

// authenticate manager
authRouter.get("/manager/check", verifyManagerToken, sendManagerBasicDetails);

// manager logout
// authRouter.post("/manager/logout", verifyManagerToken, logoutManager);

// registering new admin - NO need for this route as now admin will be registered after email verification
// authRouter.post("/admin/register", verifyAdmin, createNewAdmin);



module.exports = authRouter;