const mongoose = require("mongoose");
require("dotenv").config();
async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_SECRET);
        console.log("DB Connected successfully");
    }
    catch(error){
       console.log(error); 
    }
}


module.exports = connectDB;