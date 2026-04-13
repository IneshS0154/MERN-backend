import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";

dotenv.config({
    path: './.env'
});

const startserver = async () => {
    try {
        await connectDB()
        app.on("error", (error) => {
            console.log("Error", error);
            throw error;
        });    
        app.listen(process.env.PORT || 8000, () => {
            console.log(`Serevr is running on port: 
                ${process.env.PORT}`);
            
        })
    } catch (error) {
        console.error("Error starting server:", error);
    }
}

startserver();