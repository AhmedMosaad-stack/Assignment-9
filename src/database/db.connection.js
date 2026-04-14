import mongoose from "mongoose";
import envConfig from "../env.config.js";

const {database} = envConfig

export default async function dbConnection(){
    try {
        await mongoose.connect(database.MONGO_URL)
        console.log("Database connection established")
    } catch (error) {
        console.error("Error connecting to database:", error)
    }
}