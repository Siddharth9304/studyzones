const jwt = require("jsonwebtoken");
const CustomError = require("../../utils/CustomError");
const mongoose = require("mongoose");

const loginAdminToManagerPanel = async (req, res) => {
    try {
        const { libraryId } = req.params;

        if (!libraryId) {
            throw new CustomError("Library ID is required", 400);
        }

        if(mongoose.Types.ObjectId.isValid(libraryId) === false) {
            throw new CustomError("Invalid Library ID", 400);
        }

        const library = await mongoose.model("libraries").findById(libraryId);

        if (!library) {
            throw new CustomError("Library not found", 404);
        }

        if (library.admin.toString() !== req.payload._id) {
            throw new CustomError("Unauthorized access to this library", 403);
        }

        // generating jwt token
        const token = jwt.sign({ 
                libId: libraryId, 
                role: "manager"
            }, 
            process.env.JWT_KEY, 
            { expiresIn: 60 * 60 * 24 * 7 } // 7 days in seconds
        );
        
        res.cookie("managerToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // true for HTTPS
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
        });

        // redirecting to frontend manager panel
        res.status(200).json({
            status: "ok",
            message: "Logged in to manager panel successfully",
            redirectUrl: `${process.env.MANAGER_PANEL_ORIGIN}`
        });

    } catch(error) {
        console.log(error);
        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            message: error.message,
            status: "failed"
        });
    }
}

module.exports = loginAdminToManagerPanel;