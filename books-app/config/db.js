
import dotenv from "dotenv"
import mongoose from 'mongoose'

dotenv.config()

export async function connectDB() {
    try{
        let connection = await mongoose.connect(process.env.ATLAS_URI)
        console.log("MongoDB Atlas connected")
    }
    catch (e){
        console.error(e)
    }
}