const mongoose = require("mongoose");

const conn = async() => {
    try{
        await mongoose.connect(`${process.env.URI}`);
        console.log("connectd to database");
    } catch(error){
        console.log("error");
    }
};
conn();