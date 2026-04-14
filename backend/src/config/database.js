import mongoose from "mongoose";

//NOTE: async waits till the task finishes before the next start starts
const connectDB = async () => {
    try {
        const connectioInstance = await mongoose.connect
        (`${process.env.MONGODB_URI}`)
        console.log(`\n MongoDB connected successfully !!!${connectioInstance.connection.host} \n`);
    } catch (error) {
        console.error("Error connecting to MongoDB", error);
        process.exit(1);
    }
}

export default connectDB;
