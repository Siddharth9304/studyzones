const libraries = require("../../models/libraries");
const validateFields = require("../../utils/validateFields");
const jwt = require("jsonwebtoken");
const CustomError = require("../../utils/CustomError");
const User = require("../../models/users");
const Booking = require("../../models/bookings");
const password = require("../../utils/password");

const loginManager = async (req, res) => {
    try {
        // this validator fnctions ensures that req.body will always have mandatory fields, and phoneNo is valid
        validateFields.loginManager(req.body);
        const { librarySlug, libraryPassword: givenPassword } = req.body;

        const library = await libraries
            .findOne({ librarySlug })
            .populate({
                path: "admin",
                select: "_id firstName lastName phoneNo profileImageUrl"
            });

        if(!library) {
            throw new CustomError("Library not found with the given ID", 404);
        }
        
        const isRightPassword = await password.compare(givenPassword, library.libraryPassword);
        if(!isRightPassword)
            throw new CustomError("Invalid Credentials", 401);

        // fetch all users
        const users = await User.find({ library: library._id });

        // get today's date at midnight
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // fetch all seats whose booking end date is today or in future
        const seats = await Booking.find({
            library: library._id,
            endDate: { $gte: today }
        }).populate("user");

        // generating jwt token
        const token = jwt.sign({ 
                managerName: library.managerName,
                libId: library._id, 
                role: "manager"
            }, 
            process.env.JWT_KEY, 
            { expiresIn: 60 * 60 * 24 * 7 } // 7 days in seconds
        );
        
        const {libraryPassword, admin, ...libraryDetails} = library.toObject();

        // creating reply // fix admin details to send only required fields later
        const reply = {
            admin: {
                adminName: admin.firstName + " " + admin.lastName,
                _id: admin._id,
                phoneNo: admin.phoneNo,
                profileImageUrl: admin.profileImageUrl,
                role: "admin",
            },
            users,
            seats,
            library: libraryDetails,
            message: "Manager Logged in successfully",
            status: "ok"
        } 

        res.cookie("managerToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // true for HTTPS
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
        });

        // sending response with status code
        res.status(200).json(reply);

    } catch(error) {
        console.log(error);
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            message: error.message,
            status: "failed"
        });
    }
}

module.exports = loginManager;