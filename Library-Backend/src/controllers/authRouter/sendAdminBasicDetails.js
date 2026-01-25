const Admin = require("../../models/admins");
const libraries = require("../../models/libraries");
const CustomError = require("../../utils/CustomError");

const sendAdminBasicDetails = async (req, res) => {
    try {
        const { _id } = req.payload;

        const admin = await Admin.findById(_id).select("-password -__v");    

        if(!admin)
            return res.status(404).json({
                status: "failed", 
                message:"Admin doesn't exist"
            });
        
        const adminLibraries = await libraries.find({admin: admin._id}).select("-libraryPassword -__v");

        // creating reply
        const reply = {
            data: {
                admin,
                libraries: adminLibraries,
            },
            message: "Admin authenticated successfully",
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

module.exports = sendAdminBasicDetails;