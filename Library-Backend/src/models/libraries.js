const mongoose = require("mongoose");
const { Schema } = mongoose;

// librarySchema
const librarySchema = new Schema({
    admin: {
        type: Schema.Types.ObjectId,
        ref: "admins",
        required: true
    },
    libraryName: {
        type: String,
        minLength: 3,   
        maxLength: 50,
        required: true,
        trim: true  
    },
    librarySlug: {
        type: String,
        required: true, 
        unique: true,
        trim: true
    },
    libraryAddress: {
        type: String,
        minLength: 10,  
        maxLength: 100,
        trim: true  
    },
    libraryPhoneNo: {
        type: String,
        trim: true,
        match: /^[0-9]{10}$/
    },
    libraryProfilePhotoUrl: {
        type: String,
        trim: true
    },
    libraryDescription: {
        type: String,
        maxLength: 500,
        trim: true
    },
    noSeats: {
        type: Number,
        min: 5,
        default: 5
    },
    charges: {
        first: {
            type: Number,
            min: 0,
            default: 0
        },
        second: {
            type: Number,
            min: 0,
            default: 0
        },
        fullday: {    
            type: Number,
            min: 0,
            default: 0
        }
    },
    libraryPassword: {
        type: String,
        required: true,
        trim: true
    },
    managerName: {
        type: String,
        minLength: 3,   
        maxLength: 40,
        trim: true,
        required: true
    },
    managerContactNo: {
        type: String,
        trim: true,
        match: /^[0-9]{10}$/
    }
}, {
    timestamps: true
});

// creating new collection "admins"
const Library = mongoose.model("libraries", librarySchema);

module.exports = Library;