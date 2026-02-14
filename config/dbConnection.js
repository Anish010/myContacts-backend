const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        console.log("CONNECTION_STRING =", process.env.CONNECTION_STRING);
        const connect = await mongoose.connect(process.env.CONNECTION_STRING,{
            serverSelectionTimeoutMS: 5000,
        });
        console.log('MongoDB connected successfully : ', connect.connection.host, connect.connection.name);
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
}

module.exports = connectDB;