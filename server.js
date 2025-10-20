
import dotenv from 'dotenv'
import {connectDB} from './books-app/config/db.js'
import express from 'express'

dotenv.config();
connectDB();

let app = express();
const PORT = process.env.PORT || 5000

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Server is running")
})

app.listen(PORT,()=>{
    console.log(`Listening on Port ${PORT}`)
})