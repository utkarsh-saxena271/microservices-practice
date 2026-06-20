import 'dotenv/config';
import express from 'express'
import connectDB from './configs/db.config.js';

const app = express();

connectDB()
app.listen(3000, ()=>{
    console.log("server is running on port : 3000");
})