const mongoose = require("mongoose");

const user = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
    },
    address:{
        type: String,
        required: true,
    },
    avatar:{
        type: String,
        default: "https://i.pinimg.com/736x/72/32/98/72329823360e56269897813a3dbd99b6.jpg"
    },
    role:{
        type: String,
        default: "user",
        enum: ["user", "admin"],
    },
    favourites:[{
        type: mongoose.Types.ObjectId,
        ref: "books",
    }],
    cart:[{
        type: mongoose.Types.ObjectId,
        ref: "books",
    }],
    orders:[{
        type: mongoose.Types.ObjectId,
        ref: "order",
    }],
},
{timestamps:true}
);
module.exports = mongoose.model("user", user);