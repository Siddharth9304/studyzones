const mongoose = require("mongoose");
const { Schema } = mongoose;

// adminSchema
const adminSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    firstName: {
        type: String,
        minLength: 3,
        maxLength: 30,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        minLength: 3,
        maxLength: 30,
        trim: true
    },
    phoneNo: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        match: /^[0-9]{10}$/
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    profileImageUrl: {
        type: String,
        trim: true,
    },
}, {
    timestamps: true
});

// creating new collection "admins"
const Admin = mongoose.model("admins", adminSchema);

module.exports = Admin;