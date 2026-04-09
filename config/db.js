const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://jonathanbill17_db_user:BWxwZbtgW7aGRKVk@cluster2.fwr8dlk.mongodb.net/?appName=Cluster2", {});
        console.log("MongoDB OK ✅");
    } catch (err) {
        console.error("Error connecting to MongoDB", err);
        process.exit(1);        
    }
}

module.exports = connectDB;