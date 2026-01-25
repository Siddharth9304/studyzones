const jwt = require('jsonwebtoken');
const Admin = require('../../models/admins');

// to verify email
const verifyEmailAndRegisterAdmin = async (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).send({ error: 'Token is required.' });
  }

  try {
    // Verify JWT
    const decodedAdminInfo = jwt.verify(token, process.env.JWT_KEY);

    // Check if admin already exists
    const adminExists = await Admin.exists({ email: decodedAdminInfo.email });
    if (adminExists) {
      return res.status(400).send({ error: 'Admin with this email already exists.' });
    }

    // Create new admin
    const newAdmin = new Admin(decodedAdminInfo);
    await newAdmin.save();

    res.status(200).send({ message: 'Email verified and admin registered successfully.' });

  } catch (err) {
    console.log(err);

    // Handle JWT errors
    if (err.name === 'TokenExpiredError') {
      return res.status(400).send({ error: 'Token has expired. Please request a new verification email.' });
    }

    if (err.name === 'JsonWebTokenError') {
      return res.status(400).send({ error: 'Invalid token. Please check your verification link.' });
    }

    // Catch any other errors
    res.status(500).send({ error: 'Something went wrong. Please try again later.' });
  }
};

module.exports = verifyEmailAndRegisterAdmin;
