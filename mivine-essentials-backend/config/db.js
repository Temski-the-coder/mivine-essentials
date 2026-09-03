const mongoose = require("mongoose");

const connectDB = async () => {
    try {
       const uri = process.env.MONGO_URI; // Extract the username and password without displaying the password. 
       const credentials = uri?.match( /mongodb\+srv:\/\/([^:]+):([^@]+)@/ ); 
       const username = credentials?.[1]; 
       const password = credentials?.[2]; 
       console.log("MongoDB URI exists:", !!uri); 
       console.log("MongoDB username:", username); 
       console.log("MongoDB password length:", password?.length);


        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (err) {
        console.error("MongoDB connection failed.", err);
        process.exit(1)
    }
}

module.exports = connectDB;