const Library = require("../../models/libraries");
const password = require("../../utils/password"); 
const slugify = require("slugify"); 

const createLibrary = async (req, res) => {
    try {
        const { 
            libraryName, libraryAddress, libraryPhoneNo, 
            libraryDescription, noSeats, charges, 
            libraryPassword, managerName, managerContactNo 
        } = req.body;

        const adminId = req.payload._id;

        // 3. Generate Unique Slug
        let slug = slugify(libraryName, { lower: true, strict: true });
        
        // Check if slug exists and append random string if it does
        const slugExists = await Library.exists({ librarySlug: slug });
        if (slugExists) {
            slug = `${slug}-${Math.floor(1000 + Math.random() * 9000)}`;
        }

        // 4. Hash the Library Password (for user login at the library)
        const hashedPassword = await password.hash(libraryPassword);

        // 5. Create the Library Document
        const newLibrary = new Library({
            admin: adminId,
            libraryName,
            librarySlug: slug,
            libraryAddress,
            libraryPhoneNo,
            libraryDescription,
            noSeats: Number(noSeats),
            charges: {
                first: Number(charges?.first || 0),
                second: Number(charges?.second || 0),
                fullday: Number(charges?.fullday || 0)
            },
            libraryPassword: hashedPassword,
            managerName,
            managerContactNo
        });

        await newLibrary.save();

        // 6. Return Success Response
        res.status(201).json({
            status: "success",
            message: "Library initialized successfully",
            data: newLibrary
        });

    } catch (error) {
        console.error(error);
        // Handle Mongoose duplicate key errors (E11000)
        if (error.code === 11000) {
            return res.status(400).json({
                status: "failed",
                message: "A library with these details (Slug/Phone/Code) already exists."
            });
        }

        const statusCode = error.statusCode || 500;
        res.status(statusCode).json({
            message: error.message,
            status: "failed"
        });
    }
};

module.exports = createLibrary;