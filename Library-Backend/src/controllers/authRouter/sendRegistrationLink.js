const jwt = require('jsonwebtoken');
const Admin = require('../../models/admins');
const validateFields = require('../../utils/validateFields');
const password = require('../../utils/password');
const transporter = require('../../config/mailer');


const sendRegistrationLink = async (req, res) => {
    try {
        validateFields.sendRegistrationLink(req.body);

        const { email, password: adminPassword, firstName, lastName, phoneNo } = req.body;

        const adminExists = await Admin.exists({ email });

        if(adminExists) {
            throw new Error("Admin with this email already exists");
        }
        
        hashedPassword = await password.hash(adminPassword);

        // creating verification token
        const registerationToken = jwt.sign(
            { 
                email,
                firstName,
                lastName,
                phoneNo,
                password: hashedPassword
            },
            process.env.JWT_KEY,
            { expiresIn: 600 } 
        );

        // creating verification link   
        const verificationLink = `${process.env.FRONTEND_ORIGIN}/register/verify-email?token=${registerationToken}`; 

        await transporter.sendMail({
            from: '"Study Zones" <no-reply@parikshalibrary.in>',
            to: email,
            subject: "Verify Your Email",
            html: `<h3>Hello ${firstName},</h3>
                <p>Click the link below to verify your email:</p>
                <a href="${verificationLink}">${verificationLink}</a>`
        });

        res.status(200).json({
            message: "Email send successfully",
            status: "success",
            data: { verificationLink }
        });
    } catch (error) {
        console.log(error);
        const statusCode = error.statusCode || 500;     
        res.status(statusCode).json({
            message: error.message,
            status: "failed"
        });
    }
};

module.exports = sendRegistrationLink;
    