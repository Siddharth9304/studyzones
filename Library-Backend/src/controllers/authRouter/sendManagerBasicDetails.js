const libraries = require("../../models/libraries");
const User = require("../../models/users");
const Booking = require("../../models/bookings");

const sendManagerBasicDetails = async (req, res) => {
    try {
        const { libId } = req.payload;
        const library = await libraries
            .findById(libId)
            .select("-libraryPassword")
            .populate({
                path: "admin",
                select: "_id firstName lastName phoneNo profileImageUrl"
            });


        if(!library)
            return res.status(404).json({
                status: "failed", 
                message:"Library doesn't exist"
            });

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

        const { admin, ...libraryDetails } = library.toObject();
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

module.exports = sendManagerBasicDetails;