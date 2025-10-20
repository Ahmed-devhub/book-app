
import dotenv from 'dotenv'
import {connectDB} from './books-app/config/db.js'
import express from 'express'
import bookRoutes from './books-app/routes/bookRoutes.js'
import authorRoutes from './books-app/routes/authorRoutes.js'
import genreRoutes from './books-app/routes/genreRoutes.js'


dotenv.config();
connectDB();

let app = express();
const PORT = process.env.PORT || 5000

app.use(express.json());

app.use('/api/books',bookRoutes)

app.use('/api/authors',authorRoutes)

app.use('/api/genres',genreRoutes)

app.get("/",(req,res)=>{
    res.send("Server is running")
})

app.listen(PORT,()=>{
    console.log(`Listening on Port ${PORT}`)
})